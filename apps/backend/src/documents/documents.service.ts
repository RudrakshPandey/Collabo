import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async list(workspaceId: string) {
    return this.prisma.document.findMany({
      where: { workspaceId, isArchived: false },
      orderBy: { order: "asc" },
    });
  }

  async create(data: {
    workspaceId: string;
    parentId?: string;
    title?: string;
    userId: string;
  }) {
    const doc = await this.prisma.document.create({
      data: {
        workspaceId: data.workspaceId,
        parentId: data.parentId,
        title: data.title ?? "Untitled",
        order: Date.now(),
      },
    });

    // Log activity
    await this.prisma.activity.create({
      data: {
        type: "DOCUMENT_CREATED",
        userId: data.userId,
        workspaceId: data.workspaceId,
        documentId: doc.id,
      },
    });

    return doc;
  }

  async findById(id: string) {
    const doc = await this.prisma.document.findUnique({
      where: { id },
      include: { blocks: { orderBy: { order: "asc" } } },
    });
    if (!doc) throw new NotFoundException("Document not found");
    return doc;
  }

  async update(
    id: string,
    data: {
      title?: string;
      icon?: string;
      coverImage?: string;
      parentId?: string;
      order?: number;
    },
  ) {
    return this.prisma.document.update({ where: { id }, data });
  }

  async archive(id: string) {
    return this.prisma.document.update({
      where: { id },
      data: { isArchived: true },
    });
  }

  async updateBlock(blockId: string, content: Record<string, unknown>) {
    return this.prisma.block.update({
      where: { id: blockId },
      data: { content: content as any },
    });
  }

  async insertBlock(data: {
    documentId: string;
    type: string;
    content: Record<string, unknown>;
    order: number;
  }) {
    return this.prisma.block.create({
      data: {
        documentId: data.documentId,
        type: data.type,
        content: data.content as any,
        order: data.order,
      },
    });
  }
  async deleteBlock(blockId: string) {
    return this.prisma.block.delete({ where: { id: blockId } });
  }
}
