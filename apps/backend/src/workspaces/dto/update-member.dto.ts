import { IsEnum } from 'class-validator';
import { Role } from '@collabo/shared';

export class UpdateMemberDto {
  @IsEnum(Role)
  role: Role;
}
