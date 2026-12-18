import { BaseAdaptiveCardQuickView, IActionArguments, ISPFxAdaptiveCard } from '@microsoft/sp-adaptive-card-extension-base';
import * as strings from 'CopilotPromptTipsAdaptiveCardExtensionStrings';
import {
  ICopilotPromptTipsAdaptiveCardExtensionProps,
  ICopilotPromptTipsAdaptiveCardExtensionState
} from '../CopilotPromptTipsAdaptiveCardExtension';
import { stepIndex } from '../model/tipSelection';

export interface IQuickViewData {
  title: string;
  category: string;
  prompt: string;
  whyItWorks: string;
  position: string;
  isToday: boolean;
  strings: {
    promptLabel: string;
    whyLabel: string;
    todayLabel: string;
    previous: string;
    next: string;
    openCopilot: string;
    copyHint: string;
  };
  copilotUrl: string;
}

export class QuickView extends BaseAdaptiveCardQuickView<
  ICopilotPromptTipsAdaptiveCardExtensionProps,
  ICopilotPromptTipsAdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    const { tips, currentIndex, todayIndex } = this.state;
    const tip = tips[currentIndex] || { title: '', category: '', prompt: '', whyItWorks: '' };
    return {
      title: tip.title,
      category: tip.category,
      prompt: tip.prompt,
      whyItWorks: tip.whyItWorks,
      position: `${currentIndex + 1} / ${tips.length}`,
      isToday: currentIndex === todayIndex,
      strings: {
        promptLabel: strings.PromptLabel,
        whyLabel: strings.WhyItWorksLabel,
        todayLabel: strings.TipOfTheDay,
        previous: strings.PreviousButton,
        next: strings.NextButton,
        openCopilot: strings.OpenCopilotButton,
        copyHint: strings.CopyHint
      },
      copilotUrl: this.properties.copilotUrl || 'https://m365.cloud.microsoft/chat'
    };
  }

  public get title(): string {
    return this.properties.title;
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }

  public onAction(action: IActionArguments): void {
    if (action.type !== 'Submit') {
      return;
    }
    const id = (action.data as { id?: string } | undefined)?.id;
    const step = id === 'next' ? 1 : id === 'previous' ? -1 : 0;
    if (step !== 0) {
      this.setState({ currentIndex: stepIndex(this.state.currentIndex, step, this.state.tips.length) });
    }
  }
}
