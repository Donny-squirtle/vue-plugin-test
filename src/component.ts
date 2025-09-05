import { defineComponent, onMounted } from 'vue';
import { initChallenges, type TInitChallengesOptions } from 'botbye-client';

const botByeComponentProps = {
  clientKey: { type: String, required: true },
  api: { type: String, required: false },
  withoutSessions: { type: Boolean, required: false },
}

export const BotByeComponent = defineComponent({
  name: 'BotByeComponent',
  props: botByeComponentProps,
  setup(props: TInitChallengesOptions) {
    onMounted(() => {
      initChallenges({ ...props })
    });
    return () => null;
  },
});

export default BotByeComponent

