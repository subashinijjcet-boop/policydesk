export type TabId = 'ask' | 'helpdesk' | 'my-data';

export type Department = 'Engineering' | 'HR';

export type UserRole = 'employee' | 'hr';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
}

export interface PolicySection {
  id: string;
  title: string;
  /** Primary short answer shown when this section is the direct match */
  summaryAnswer: string;
  /** Full policy text of the section */
  content: string;
  /** Keywords and phrases used for deterministic matching */
  keywords: string[];
}

export interface PolicyDocument {
  id: string;
  title: string;
  visibility: 'general' | 'department';
  department?: Department;
  lastUpdated: string;
  sections: PolicySection[];
}

export interface CitationSource {
  index: number;
  documentId: string;
  documentTitle: string;
  sectionId: string;
  sectionTitle: string;
  label: string;
  excerpt: string;
}

export type AskOutcome = 'answered' | 'access_denied' | 'not_found';

export interface AskResult {
  id: string;
  question: string;
  outcome: AskOutcome;
  answerText: string;
  sources: CitationSource[];
  feedback: 'yes' | 'no' | null;
  timestamp: string;
}

export interface TicketDraft {
  draftId: string;
  title: string;
  description: string;
  sourceQuestion?: string;
  confirmed: boolean;
  createdTicketId?: string;
}

export interface Ticket {
  id: string;
  draftId: string;
  title: string;
  description: string;
  requesterEmail: string;
  department: Department;
  status: 'Open';
  createdAt: string;
}
