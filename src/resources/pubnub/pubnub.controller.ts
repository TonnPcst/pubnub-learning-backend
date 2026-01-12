import { Controller } from '@nestjs/common';
import { PubnubService } from './pubnub.service';

@Controller('pubnub')
export class PubnubController {
  constructor(private readonly pubnubService: PubnubService) {}
}
