import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import { Role } from '@collabo/shared';
import { ROLES_KEY } from '../guards/roles.guard';

export const GetUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

export const Roles = (role: Role) => SetMetadata(ROLES_KEY, role);
