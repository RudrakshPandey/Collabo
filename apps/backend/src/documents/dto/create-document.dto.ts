import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  workspaceId: string;

  @IsOptional()
  @IsString()
  parentId?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  title?: string;
}
