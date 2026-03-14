import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WorkspacesService } from './workspaces.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { PrismaService } from '../prisma/prisma.service';

@UseGuards(JwtAuthGuard)
@Controller('workspaces')
export class WorkspacesController {
  constructor(
    private workspaces: WorkspacesService,
    private prisma: PrismaService,
  ) {}

  @Get()
  async list(@GetUser() user: { id: string }) {
    return { data: await this.workspaces.listForUser(user.id) };
  }

  @Post()
  async create(@GetUser() user: { id: string }, @Body() dto: CreateWorkspaceDto) {
    return { data: await this.workspaces.create(user.id, dto.name, dto.slug) };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return { data: await this.workspaces.findById(id) };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<CreateWorkspaceDto>) {
    return { data: await this.workspaces.update(id, dto) };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.workspaces.delete(id);
  }

  @Post(':id/invite')
  async invite(@Param('id') workspaceId: string, @Body() dto: InviteMemberDto) {
    return { data: await this.workspaces.invite(workspaceId, dto.email, dto.role, this.prisma) };
  }

  @Patch(':id/members/:userId')
  async updateMember(
    @Param('id') workspaceId: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateMemberDto,
  ) {
    return { data: await this.workspaces.updateMemberRole(workspaceId, userId, dto.role) };
  }

  @Delete(':id/members/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeMember(@Param('id') workspaceId: string, @Param('userId') userId: string) {
    await this.workspaces.removeMember(workspaceId, userId);
  }
}
