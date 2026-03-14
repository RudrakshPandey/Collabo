import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@collabo/shared';
import { ROLE_HIERARCHY } from '@collabo/shared';

export const ROLES_KEY = 'roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRole = this.reflector.get<Role>(ROLES_KEY, context.getHandler());
    if (!requiredRole) return true;

    const request = context.switchToHttp().getRequest();
    const userRole: Role = request.userRole;

    if (!userRole) throw new ForbiddenException();

    const hasPermission = ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
    if (!hasPermission) throw new ForbiddenException('Insufficient permissions');
    return true;
  }
}
