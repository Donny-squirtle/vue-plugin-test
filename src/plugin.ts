import { App } from 'vue';
import { initChallenges } from 'botbye-client';
import { TBotByeOptions } from './type';

export const BotByeVuePlugin = {
  install(app: App, options: TBotByeOptions) {
    initChallenges({
      api: options.api,
      clientKey: options.clientKey,
      disableTelemetry: options.disableTelemetry ?? false,
    })
  },
}
