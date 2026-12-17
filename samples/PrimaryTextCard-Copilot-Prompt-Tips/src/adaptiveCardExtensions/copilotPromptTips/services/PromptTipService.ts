import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { IPromptTip } from '../model/IPromptTip';

/** The list item fields this card reads. Column internal names are listed in the README. */
export interface IPromptTipItem {
  Title?: string;
  Category?: string;
  PromptText?: string;
  WhyItWorks?: string;
}

/** Turns list items into tips, skipping items without a prompt, and trims the text. */
export const toPromptTips = (items: IPromptTipItem[]): IPromptTip[] =>
  items
    .filter(item => item && typeof item.PromptText === 'string' && item.PromptText.trim().length > 0)
    .map(item => ({
      title: (item.Title || '').trim() || 'Prompt tip',
      category: (item.Category || '').trim(),
      prompt: item.PromptText!.trim(),
      whyItWorks: (item.WhyItWorks || '').trim()
    }));

/** Builds the REST URL that reads the tips, in list order. */
export const promptTipsUrl = (webUrl: string, listTitle: string): string =>
  `${webUrl.replace(/\/$/, '')}/_api/web/lists/getbytitle('${encodeURIComponent(listTitle.replace(/'/g, "''"))}')/items` +
  `?$select=Title,Category,PromptText,WhyItWorks&$orderby=ID&$top=500`;

/** Reads the tips from a list on the current site with the signed-in user's permissions. */
export const loadPromptTips = async (client: SPHttpClient, webUrl: string, listTitle: string): Promise<IPromptTip[]> => {
  const response: SPHttpClientResponse = await client.get(promptTipsUrl(webUrl, listTitle), SPHttpClient.configurations.v1, {
    headers: { Accept: 'application/json;odata=nometadata' }
  });
  if (!response.ok) {
    throw new Error(response.status === 404 ? `The list "${listTitle}" was not found on this site.` : `Reading the list failed (${response.status}).`);
  }
  const body: { value: IPromptTipItem[] } = await response.json();
  return toPromptTips(body.value || []);
};
