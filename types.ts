export interface NavItem {
  label: string;
  href: string;
}

export interface BudgetItem {
  name: string;
  value: number;
  fill: string;
}

export interface RiskItem {
  title: string;
  description: string;
  mitigation: string;
}

export interface ContactInfo {
  phones: string[];
  email: string;
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  isError?: boolean;
}