import type { Role } from '../users';

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
}