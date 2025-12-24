export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  imageUrl?: string;
  riskLevel?: 'green' | 'yellow' | 'red';
  audioDataUri?: string;
};
