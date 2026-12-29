import type { Role } from './role.enum';

export interface User {
  id: string;
  nom: string;
  email: string;
  passwordHash: string;
  role: Role;
}