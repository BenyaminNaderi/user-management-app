export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | "inactive" | 'pending';
  joinedDate: string;
  avatar?: string;
}

export type UserStatus = 'active' | "inactive" | 'pending';