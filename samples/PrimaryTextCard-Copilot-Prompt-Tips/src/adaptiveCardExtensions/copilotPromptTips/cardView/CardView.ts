import {
  BaseComponentsCardView,
  ComponentsCardViewParameters,
  IExternalLinkCardAction,
  IQuickViewCardAction,
  PrimaryTextCardView
} from '@microsoft/sp-adaptive-card-extension-base';
import * as strings from 'CopilotPromptTipsAdaptiveCardExtensionStrings';
import {
  ICopilotPromptTipsAdaptiveCardExtensionProps,
  ICopilotPromptTipsAdaptiveCardExtensionState,
  QUICK_VIEW_REGISTRY_ID
} from '../CopilotPromptTipsAdaptiveCardExtension';

export class CardView extends BaseComponentsCardView<
  ICopilotPromptTipsAdaptiveCardExtensionProps,
  ICopilotPromptTipsAdaptiveCardExtensionState,
  ComponentsCardViewParameters
> {
  public get cardViewParameters(): ComponentsCardViewParameters {
    const { status, tips, todayIndex, errorMessage } = this.state;
    const cardBar = { componentName: 'cardBar' as const, title: this.properties.title };

    if (status !== 'ready') {
      const header = status === 'loading' ? strings.Loading : status === 'empty' ? strings.EmptyTitle : strings.ErrorTitle;
      const body = status === 'loading' ? '' : status === 'empty' ? strings.EmptyDescription : errorMessage;
      return PrimaryTextCardView({
        cardBar,
        header: { componentName: 'text', text: header },
        body: { componentName: 'text', text: body },
        footer: undefined
      });
    }

    const tip = tips[todayIndex];
    return PrimaryTextCardView({
      cardBar,
      header: { componentName: 'text', text: tip.title },
      body: { componentName: 'text', text: tip.category ? `${strings.TryItIn} ${tip.category}` : strings.TipOfTheDay },
      footer: {
        componentName: 'cardButton',
        title: strings.ShowPromptButton,
        action: { type: 'QuickView', parameters: { view: QUICK_VIEW_REGISTRY_ID } }
      }
    });
  }

  public get onCardSelection(): IQuickViewCardAction | IExternalLinkCardAction | undefined {
    if (this.state.status !== 'ready') {
      return undefined;
    }
    return { type: 'QuickView', parameters: { view: QUICK_VIEW_REGISTRY_ID } };
  }
}
