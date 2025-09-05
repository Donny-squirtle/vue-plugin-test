import { App } from 'vue';
import { initChallenges, type TInitChallengesOptions } from 'botbye-client';

export const BotByeVuePlugin = {
  install(app: App, options: TInitChallengesOptions) {
    initChallenges({
      api: options.api,
      clientKey: options.clientKey,
        withoutSessions: options.withoutSessions,
        withoutReload: options.withoutReload,
        withoutRemoteStorage: options.withoutRemoteStorage,
    })
  },
}
