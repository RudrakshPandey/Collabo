import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@collabo/shared';

@Injectable()
export class WorkspacesService {
  constructor(private prisma: PrismaService) {}

  async listForUser(userId: string) {
    const memberships = await this.prisma.membership.findMany({
      where: { userId },
      include: { workspace: true },
    });
    return memberships.map((m) => ({ ...m.workspace, role: m.role }));
  }

  async create(userId: string, name: string, slug: string) {
    const exists = await this.prisma.workspace.findUnique({ where: { slug } });
    if (exists) throw new ConflictException('Slug already taken');

    return this.prisma.workspace.create({
      data: {
        name,
        slug,
        members: { create: { userId, role: Role.OWNER } },
      },
    });
  }

  async findById(id: string) {
    const ws = await this.prisma.workspace.findUnique({
      where: { id },
      include: { members: { include: { user: true } } },
    });
    if (!ws) throw new NotFoundException('Workspace not found');
    return ws;
  }

  async update(id: string, data: { name?: string; slug?: string }) {
    return this.prisma.workspace.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.workspace.delete({ where: { id } });
  }

  async invite(workspaceId: string, email: string, role: Role, prismaService: PrismaService) {
    const user = await prismaService.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');

    const existing = await prismaService.membership.findUnique({
      where: { userId_workspaceId: { userId: user.id, workspaceId } },
    });
    if (existing) throw new ConflictException('User is already a member');

    return prismaService.membership.create({
      data: { userId: user.id, workspaceId, role },
    });
  }

  async updateMemberRole(workspaceId: string, userId: string, role: Role) {
    return this.prisma.membership.update({
      where: { userId_workspaceId: { userId, workspaceId } },
      data: { role },
    });
  }

  async removeMember(workspaceId: string, userId: string) {
    return this.prisma.membership.delete({
      where: { userId_workspaceId: { userId, workspaceId } },
    });
  }

  async getUserRole(workspaceId: string, userId: string): Promise<Role | null> {
    const m = await this.prisma.membership.findUnique({
      where: { userId_workspaceId: { userId, workspaceId } },
    });
    return (m?.role as Role) ?? null;
  }
}
