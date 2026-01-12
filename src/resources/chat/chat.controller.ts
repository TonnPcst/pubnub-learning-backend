import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { PubnubService } from 'src/resources/pubnub/pubnub.service';
import { CreateChatDto } from './dto/create-chat.dto';

@ApiTags('Chat')
@Controller('chat')
export class ChatController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pubnubService: PubnubService,
  ) {}

  @Post('send')
  async sendMessage(@Body() data: CreateChatDto) {
    const saveMsg = await this.prisma.message.create({
      data: {
        content: data.content,
        sender: data.sender,
        channel: data.channel,
      },
    });

    if (!saveMsg) {
      throw new Error('Message not saved');
    }

    await this.pubnubService.publishMessage(data.channel, {
      text: saveMsg.content,
      from: saveMsg.sender,
      id: saveMsg.id,
      createdAt: saveMsg.created_at,
    });

    return saveMsg;
  }
}
