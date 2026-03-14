import { IsString, IsNumber } from 'class-validator';

export class CreateCommentDto {
  @IsString()
  blockId: string;

  @IsString()
  text: string;

  @IsNumber()
  anchorStart: number;

  @IsNumber()
  anchorEnd: number;
}
