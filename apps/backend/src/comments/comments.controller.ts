import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CreateReplyDto } from './dto/create-reply.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class CommentsController {
  constructor(private comments: CommentsService) {}

  @Get('documents/:documentId/comments')
  async list(@Param('documentId') documentId: string) {
    return { data: await this.comments.listByDocument(documentId) };
  }

  @Post('documents/:documentId/comments')
  async create(
    @Param('documentId') documentId: string,
    @GetUser() user: { id: string },
    @Body() dto: CreateCommentDto,
  ) {
    return {
      data: await this.comments.create({
        documentId,
        blockId: dto.blockId,
        authorId: user.id,
        text: dto.text,
        anchorStart: dto.anchorStart,
        anchorEnd: dto.anchorEnd,
      }),
    };
  }

  @Patch('comments/:id/resolve')
  @HttpCode(HttpStatus.OK)
  async resolve(@Param('id') id: string) {
    return { data: await this.comments.toggleResolve(id) };
  }

  @Post('comments/:id/replies')
  async reply(
    @Param('id') commentId: string,
    @GetUser() user: { id: string },
    @Body() dto: CreateReplyDto,
  ) {
    return { data: await this.comments.addReply(commentId, user.id, dto.text) };
  }
}
