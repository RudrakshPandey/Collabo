import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@UseGuards(JwtAuthGuard)
@Controller('documents')
export class DocumentsController {
  constructor(private docs: DocumentsService) {}

  @Get()
  async list(@Query('workspaceId') workspaceId: string) {
    return { data: await this.docs.list(workspaceId) };
  }

  @Post()
  async create(@GetUser() user: { id: string }, @Body() dto: CreateDocumentDto) {
    return {
      data: await this.docs.create({
        workspaceId: dto.workspaceId,
        parentId: dto.parentId,
        title: dto.title,
        userId: user.id,
      }),
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return { data: await this.docs.findById(id) };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateDocumentDto) {
    return { data: await this.docs.update(id, dto) };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async archive(@Param('id') id: string) {
    await this.docs.archive(id);
  }
}
