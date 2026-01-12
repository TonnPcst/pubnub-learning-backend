import { Injectable } from '@nestjs/common';
import * as PubNub from 'pubnub';

@Injectable()
export class PubnubService {
  private pubnub: PubNub;

  constructor() {
    this.pubnub = new PubNub({
      publishKey: process.env.PUBNUB_PUBLISH_KEY,
      subscribeKey: process.env.PUBNUB_SUBSCRIBE_KEY || '',
      userId: 'nestjs-backend-service',
    });
  }

  async publishMessage(channel: string, message: any) {
    return await this.pubnub.publish({
      channel,
      message,
    });
  }
}
