export interface Message {
  id?: number;
  name: string;
  content: string;
  important: boolean;
  createdAt?: string;
}
