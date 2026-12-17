import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { CopilotPromptTipsPropertyPane } from './CopilotPromptTipsPropertyPane';
import { IPromptTip } from './model/IPromptTip';
import { sampleTips } from './model/sampleTips';
import { tipOfTheDayIndex } from './model/tipSelection';
import { loadPromptTips } from './services/PromptTipService';

export interface ICopilotPromptTipsAdaptiveCardExtensionProps {
  title: string;
  listTitle: string;
  useSampleData: boolean;
  copilotUrl: string;
}

export type TipsStatus = 'loading' | 'ready' | 'empty' | 'error';

export interface ICopilotPromptTipsAdaptiveCardExtensionState {
  status: TipsStatus;
  tips: IPromptTip[];
  /** Index of the tip shown in the quick view. Starts at the tip of the day. */
  currentIndex: number;
  /** Index of today's tip, shown on the card. */
  todayIndex: number;
  errorMessage: string;
}

const CARD_VIEW_REGISTRY_ID: string = 'CopilotPromptTips_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID: string = 'CopilotPromptTips_QUICK_VIEW';

export default class CopilotPromptTipsAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  ICopilotPromptTipsAdaptiveCardExtensionProps,
  ICopilotPromptTipsAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: CopilotPromptTipsPropertyPane | undefined;

  public onInit(): Promise<void> {
    this.state = { status: 'loading', tips: [], currentIndex: -1, todayIndex: -1, errorMessage: '' };

    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    return this._loadTips();
  }

  private async _loadTips(): Promise<void> {
    try {
      const tips: IPromptTip[] = this.properties.useSampleData !== false
        ? sampleTips
        : await loadPromptTips(this.context.spHttpClient, this.context.pageContext.web.absoluteUrl, this.properties.listTitle || 'Copilot Prompt Tips');
      const todayIndex = tipOfTheDayIndex(tips.length, new Date());
      this.setState({
        status: tips.length > 0 ? 'ready' : 'empty',
        tips,
        todayIndex,
        currentIndex: todayIndex,
        errorMessage: ''
      });
    } catch (error) {
      this.setState({
        status: 'error',
        tips: [],
        todayIndex: -1,
        currentIndex: -1,
        errorMessage: error instanceof Error ? error.message : String(error)
      });
    }
  }

  public get title(): string {
    return this.properties.title;
  }

  protected loadPropertyPaneResources(): Promise<void> {
    return import(
      /* webpackChunkName: 'CopilotPromptTips-property-pane'*/
      './CopilotPromptTipsPropertyPane'
    ).then(component => {
      this._deferredPropertyPane = new component.CopilotPromptTipsPropertyPane();
    });
  }

  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    if (oldValue !== newValue && (propertyPath === 'useSampleData' || propertyPath === 'listTitle')) {
      this.setState({ status: 'loading' });
      // _loadTips catches its own errors and shows them on the card.
      this._loadTips().then((): void => undefined, (): void => undefined);
    }
  }

  protected renderCard(): string | undefined {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane!.getPropertyPaneConfiguration(this.properties.useSampleData !== false);
  }
}
