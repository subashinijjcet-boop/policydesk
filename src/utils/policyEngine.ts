import { POLICY_DOCUMENTS } from '../data/mockData';
import {
  AskResult,
  CitationSource,
  PolicyDocument,
  PolicySection,
  TicketDraft,
  User,
} from '../types/policy';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'do',
  'does',
  'did',
  'i',
  'me',
  'my',
  'we',
  'our',
  'you',
  'your',
  'how',
  'many',
  'much',
  'what',
  'when',
  'where',
  'who',
  'which',
  'can',
  'could',
  'should',
  'would',
  'will',
  'get',
  'have',
  'has',
  'had',
  'in',
  'on',
  'at',
  'to',
  'for',
  'of',
  'with',
  'about',
  'from',
  'by',
  'or',
  'and',
  'if',
  'any',
  'there',
  'company',
  'policy',
  'policies',
  'acme',
  'employee',
  'employees',
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export function canUserAccessDocument(user: User, doc: PolicyDocument): boolean {
  if (doc.visibility === 'general') {
    return true;
  }
  return doc.department === user.department;
}

export function getAccessibleDocuments(user: User): PolicyDocument[] {
  return POLICY_DOCUMENTS.filter((doc) => canUserAccessDocument(user, doc));
}

interface ScoredMatch {
  doc: PolicyDocument;
  section: PolicySection;
  score: number;
}

function scoreSection(queryNorm: string, queryTokens: string[], doc: PolicyDocument, section: PolicySection): number {
  let score = 0;
  const titleNorm = normalize(section.title);
  const docTitleNorm = normalize(doc.title);

  // Exact or substring phrase match against section keywords
  for (const kw of section.keywords) {
    const kwNorm = normalize(kw);
    if (queryNorm.includes(kwNorm)) {
      score += kwNorm.includes(' ') ? 12 : 7;
    }
  }

  // Title phrase match
  if (queryNorm.includes(titleNorm)) {
    score += 10;
  }

  // Document title match when paired with meaningful query words
  if (queryNorm.includes(docTitleNorm) && queryTokens.length > 0) {
    score += 4;
  }

  // Token overlap against keywords, title, and content
  const keywordTokens = new Set(section.keywords.flatMap((kw) => tokenize(kw)));
  const titleTokens = new Set(tokenize(section.title));
  const contentTokens = new Set(tokenize(section.content));

  for (const token of queryTokens) {
    if (titleTokens.has(token)) {
      score += 4;
    }
    if (keywordTokens.has(token)) {
      score += 3;
    } else if (contentTokens.has(token)) {
      score += 1.5;
    }
  }

  return score;
}

export function answerPolicyQuestion(question: string, user: User): AskResult {
  const trimmed = question.trim();
  const queryNorm = normalize(trimmed);
  const queryTokens = tokenize(trimmed);
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const resultId = `ask-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (!trimmed || (queryTokens.length === 0 && queryNorm.length < 3)) {
    return {
      id: resultId,
      question: trimmed,
      outcome: 'not_found',
      answerText: 'Not found in the policy documents.',
      sources: [],
      feedback: null,
      timestamp,
    };
  }

  const allMatches: ScoredMatch[] = [];
  for (const doc of POLICY_DOCUMENTS) {
    for (const section of doc.sections) {
      const score = scoreSection(queryNorm, queryTokens, doc, section);
      if (score >= 4) {
        allMatches.push({ doc, section, score });
      }
    }
  }

  allMatches.sort((a, b) => b.score - a.score);

  if (allMatches.length === 0) {
    // FR-03: Nothing relevant found -> do not call any AI model, offer ticket
    return {
      id: resultId,
      question: trimmed,
      outcome: 'not_found',
      answerText: 'Not found in the policy documents.',
      sources: [],
      feedback: null,
      timestamp,
    };
  }

  // FR-02: Check if the best-matching document is restricted from the user's department
  const topMatch = allMatches[0];
  const restrictedMatch = allMatches.find(
    (m) => !canUserAccessDocument(user, m.doc) && m.score >= topMatch.score * 0.75
  );

  if (!canUserAccessDocument(user, topMatch.doc) || restrictedMatch) {
    // Strictly show NOTHING from the restricted document
    return {
      id: resultId,
      question: trimmed,
      outcome: 'access_denied',
      answerText: `You do not have access to this policy. The document related to your question is restricted to another department, and your account (${user.department}) only has access to general policies and ${user.department} documents.`,
      sources: [],
      feedback: null,
      timestamp,
    };
  }

  // Filter strictly to permitted documents
  const permittedMatches = allMatches.filter((m) => canUserAccessDocument(user, m.doc));
  if (permittedMatches.length === 0) {
    return {
      id: resultId,
      question: trimmed,
      outcome: 'not_found',
      answerText: 'Not found in the policy documents.',
      sources: [],
      feedback: null,
      timestamp,
    };
  }

  // Pick top 1-2 closely relevant sections from permitted documents
  const primary = permittedMatches[0];
  const selected: ScoredMatch[] = [primary];
  if (
    permittedMatches.length > 1 &&
    permittedMatches[1].score >= primary.score * 0.75 &&
    permittedMatches[1].score >= 8
  ) {
    selected.push(permittedMatches[1]);
  }

  const sources: CitationSource[] = selected.map((match, idx) => {
    const citationIndex = idx + 1;
    return {
      index: citationIndex,
      documentId: match.doc.id,
      documentTitle: match.doc.title,
      sectionId: match.section.id,
      sectionTitle: match.section.title,
      label: `[${citationIndex}] ${match.doc.title}: ${match.section.title}`,
      excerpt: match.section.content,
    };
  });

  // FR-01: Every answer includes document title and section as [n] citation
  const answerText = selected
    .map((match, idx) => `${match.section.summaryAnswer} [${idx + 1}]`)
    .join(' ');

  return {
    id: resultId,
    question: trimmed,
    outcome: 'answered',
    answerText,
    sources,
    feedback: null,
    timestamp,
  };
}

export function createTicketDraft(
  user: User,
  topic?: string,
  reason: 'not_found' | 'access_denied' | 'manual' = 'manual'
): TicketDraft {
  const draftId = `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const cleanedTopic = topic?.trim();

  if (cleanedTopic && reason === 'not_found') {
    const shortTitle =
      cleanedTopic.length > 58 ? `${cleanedTopic.slice(0, 55).trim()}...` : cleanedTopic;
    return {
      draftId,
      title: `Policy inquiry: ${shortTitle}`,
      description: `Employee ${user.email} (${user.department}) asked: "${cleanedTopic}". No matching policy was found in the available documents. Please review and provide guidance.`,
      sourceQuestion: cleanedTopic,
      confirmed: false,
    };
  }

  if (cleanedTopic && reason === 'access_denied') {
    const shortTitle =
      cleanedTopic.length > 58 ? `${cleanedTopic.slice(0, 55).trim()}...` : cleanedTopic;
    return {
      draftId,
      title: `Restricted policy request: ${shortTitle}`,
      description: `Employee ${user.email} (${user.department}) asked: "${cleanedTopic}". Access to the relevant department-restricted document is not enabled for ${user.department}. Please assist with this request.`,
      sourceQuestion: cleanedTopic,
      confirmed: false,
    };
  }

  if (cleanedTopic) {
    const shortTitle =
      cleanedTopic.length > 58 ? `${cleanedTopic.slice(0, 55).trim()}...` : cleanedTopic;
    return {
      draftId,
      title: shortTitle,
      description: `Submitted by ${user.email} (${user.department}): ${cleanedTopic}`,
      sourceQuestion: cleanedTopic,
      confirmed: false,
    };
  }

  return {
    draftId,
    title: 'Policy clarification request',
    description: `Submitted by ${user.email} (${user.department}): I need help clarifying a company policy question that is not covered in my accessible documents.`,
    confirmed: false,
  };
}
