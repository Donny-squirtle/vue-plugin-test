import { defineComponent, onMounted } from 'vue';
import { initChallenges } from 'botbye-client';
import type { TBotByeOptions } from './type';

const botByeComponentProps = {
  clientKey: { type: String, required: true },
  api: { type: String, required: false },
  withoutSessions: { type: Boolean, required: false },
}

export const BotByeComponent = defineComponent({
  name: 'BotByeComponent',
  props: botByeComponentProps,
  setup(props: TBotByeOptions) {
    onMounted(() => {
      initChallenges({ ...props })
    });
    return () => null;
  },
});

export default BotByeComponent

