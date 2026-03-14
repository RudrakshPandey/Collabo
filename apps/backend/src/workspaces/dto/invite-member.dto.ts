import { IsEmail, IsEnum } from 'class-validator';
import { Role } from '@collabo/shared';

export class InviteMemberDto {
  @IsEmail()
  email: string;

  @IsEnum(Role)
  role: Role;
}
