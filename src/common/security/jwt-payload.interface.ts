import { UserRole } from '../../../generated/prisma/enums';

export interface JwtPayload {
  sub: string;
  id: number;
  role: UserRole;
}
