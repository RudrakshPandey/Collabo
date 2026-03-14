import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async listByDocument(documentId: string) {
    return this.prisma.comment.findMany({
      where: { documentId },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true, email: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatarUrl: true, email: true } },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(data: {
    documentId: string;
    blockId: string;
    authorId: string;
    text: string;
    anchorStart: number;
    anchorEnd: number;
  }) {
    return this.prisma.comment.create({
      data,
      include: {
        author: { select: { id: true, name: true, avatarUrl: true, email: true } },
        replies: true,
      },
    });
  }

  async toggleResolve(id: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Comment not found');
    return this.prisma.comment.update({
      where: { id },
      data: { resolved: !comment.resolved },
    });
  }

  async addReply(commentId: string, authorId: string, text: string) {
    return this.prisma.reply.create({
      data: { commentId, authorId, text },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true, email: true } },
      },
    });
  }
}
