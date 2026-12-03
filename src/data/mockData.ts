import { PolicyDocument, User } from '../types/policy';

export const SAMPLE_USERS: User[] = [
  {
    id: 'user-asha',
    name: 'Asha',
    email: 'asha@acme.example',
    role: 'employee',
    department: 'Engineering',
  },
  {
    id: 'user-priya',
    name: 'Priya',
    email: 'priya@acme.example',
    role: 'hr',
    department: 'HR',
  },
];

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'doc-leave-policy',
    title: 'Leave Policy',
    visibility: 'general',
    lastUpdated: '2026-01-15',
    sections: [
      {
        id: 'sec-annual-leave',
        title: 'Annual leave',
        summaryAnswer: 'Every employee gets 24 days of paid annual leave in a calendar year.',
        content:
          'Every employee gets 24 days of paid annual leave in a calendar year. Leave accrues at 2 days per month, and up to 5 unused days may be carried over into Q1 of the following year with manager approval.',
        keywords: [
          'annual leave',
          'vacation',
          'pto',
          'paid leave',
          'holidays',
          'days off',
          'carry over',
          'carryover',
          'leave days',
          'time off',
        ],
      },
      {
        id: 'sec-sick-leave',
        title: 'Sick leave',
        summaryAnswer:
          'Employees are entitled to up to 10 days of paid sick leave per calendar year. Absences longer than 3 consecutive working days require a medical certificate.',
        content:
          'Employees are entitled to up to 10 days of paid sick leave per calendar year. Absences longer than 3 consecutive working days require a medical certificate uploaded in the HR portal.',
        keywords: ['sick leave', 'illness', 'medical certificate', 'doctor note', 'unwell', 'sick day', 'sick days'],
      },
      {
        id: 'sec-parental-leave',
        title: 'Parental leave',
        summaryAnswer:
          'Primary caregivers receive 16 weeks of paid parental leave, and secondary caregivers receive 6 weeks of paid parental leave within 12 months of birth or adoption.',
        content:
          'Primary caregivers receive 16 weeks of paid parental leave, and secondary caregivers receive 6 weeks of paid parental leave within 12 months of birth or adoption.',
        keywords: ['parental leave', 'maternity', 'paternity', 'adoption', 'caregiver', 'baby', 'childbirth'],
      },
      {
        id: 'sec-public-holidays',
        title: 'Public holidays',
        summaryAnswer:
          'Acme observes 11 national and regional public holidays each year. Employees required to work on a public holiday receive a day off in lieu within 60 days.',
        content:
          'Acme observes 11 national and regional public holidays each year. Employees required to work on a public holiday receive a day off in lieu within 60 days.',
        keywords: ['public holiday', 'public holidays', 'bank holiday', 'day off in lieu', 'national holiday'],
      },
    ],
  },
  {
    id: 'doc-code-of-conduct',
    title: 'Code of Conduct',
    visibility: 'general',
    lastUpdated: '2026-02-01',
    sections: [
      {
        id: 'sec-working-hours',
        title: 'Working hours & hybrid work',
        summaryAnswer:
          'Standard core collaboration hours are 10:00 to 16:00 local time, Monday through Friday. Full-time employees may work remotely up to two days per week with team alignment.',
        content:
          'Standard core collaboration hours are 10:00 to 16:00 local time, Monday through Friday. Full-time employees may work remotely up to two days per week with team alignment.',
        keywords: [
          'working hours',
          'core hours',
          'hybrid',
          'remote work',
          'work from home',
          'wfh',
          'office days',
          'schedule',
        ],
      },
      {
        id: 'sec-gifts-hospitality',
        title: 'Gifts & hospitality',
        summaryAnswer:
          'Employees must not accept gifts, meals, or hospitality from vendors or clients valued above $75 USD. Any permitted gift above $25 must be logged in the compliance register within 7 days.',
        content:
          'Employees must not accept gifts, meals, or hospitality from vendors or clients valued above $75 USD. Any permitted gift above $25 must be logged in the compliance register within 7 days.',
        keywords: ['gift', 'gifts', 'hospitality', 'vendor', 'bribe', 'client meal', 'compliance register'],
      },
      {
        id: 'sec-confidentiality',
        title: 'Confidentiality & data handling',
        summaryAnswer:
          'Company source code, customer records, and internal financial data must never be uploaded to unapproved external tools or shared outside authorized Acme workspaces.',
        content:
          'Company source code, customer records, and internal financial data must never be uploaded to unapproved external tools or shared outside authorized Acme workspaces.',
        keywords: [
          'confidentiality',
          'data handling',
          'source code',
          'customer data',
          'nda',
          'security',
          'external tools',
          'code of conduct',
        ],
      },
      {
        id: 'sec-respectful-workplace',
        title: 'Respectful workplace',
        summaryAnswer:
          'Acme maintains zero tolerance for harassment, discrimination, or retaliation. Concerns can be reported confidentially to your manager, People Ops, or through the Helpdesk.',
        content:
          'Acme maintains zero tolerance for harassment, discrimination, or retaliation. Concerns can be reported confidentially to your manager, People Ops, or through the Helpdesk.',
        keywords: ['harassment', 'discrimination', 'retaliation', 'respectful', 'conduct', 'report concern', 'ethics'],
      },
    ],
  },
  {
    id: 'doc-salary-bands',
    title: 'Salary Bands',
    visibility: 'department',
    department: 'HR',
    lastUpdated: '2026-03-01',
    sections: [
      {
        id: 'sec-levels',
        title: 'Engineering & corporate levels',
        summaryAnswer:
          'Base salary bands are: L3 (Associate) $95,000–$120,000, L4 (Engineer / Specialist) $125,000–$155,000, L5 (Senior) $160,000–$195,000, and L6 (Staff / Manager) $200,000–$245,000.',
        content:
          'Base salary bands are: L3 (Associate) $95,000–$120,000, L4 (Engineer / Specialist) $125,000–$155,000, L5 (Senior) $160,000–$195,000, and L6 (Staff / Manager) $200,000–$245,000.',
        keywords: [
          'salary band',
          'salary bands',
          'salary',
          'compensation',
          'pay band',
          'pay range',
          'l3',
          'l4',
          'l5',
          'l6',
          'base pay',
          'wage',
        ],
      },
      {
        id: 'sec-comp-review',
        title: 'Annual compensation review',
        summaryAnswer:
          'Base salary band adjustments and merit increases are reviewed once per year in March by HR and Finance. Out-of-cycle adjustments require VP and HR Partner approval.',
        content:
          'Base salary band adjustments and merit increases are reviewed once per year in March by HR and Finance. Out-of-cycle adjustments require VP and HR Partner approval.',
        keywords: ['compensation review', 'merit increase', 'raise', 'promotion pay', 'out-of-cycle', 'pay review'],
      },
      {
        id: 'sec-bonuses',
        title: 'Bonuses & equity',
        summaryAnswer:
          'Target annual performance bonuses range from 8% at L3 to 20% at L6, funded based on company and individual performance ratings.',
        content:
          'Target annual performance bonuses range from 8% at L3 to 20% at L6, funded based on company and individual performance ratings.',
        keywords: ['bonus', 'bonuses', 'equity', 'performance bonus', 'variable pay'],
      },
    ],
  },
];
