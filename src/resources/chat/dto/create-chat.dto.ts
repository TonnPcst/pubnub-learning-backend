import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateChatDto {
  @ApiProperty({
    description: 'The content of the message',
    example: 'Hello world',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    description: 'The sender of the message',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  sender: string;

  @ApiProperty({
    description: 'The channel of the message',
    example: 'general',
  })
  @IsString()
  @IsNotEmpty()
  channel: string;
}
