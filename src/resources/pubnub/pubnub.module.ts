import { Module } from '@nestjs/common';
import { PubnubService } from './pubnub.service';
import { PubnubController } from './pubnub.controller';

@Module({
  imports: [],
  controllers: [PubnubController],
  providers: [PubnubService],
  exports: [PubnubService],
})
export class PubnubModule {}
