import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { PrismaModule } from 'src/common/prisma/prisma.module';
import { PubnubModule } from 'src/resources/pubnub/pubnub.module';

@Module({
  imports: [PrismaModule, PubnubModule],
  controllers: [ChatController],
  providers: [ChatService],
  exports: [ChatService],
})
export class ChatModule {}
