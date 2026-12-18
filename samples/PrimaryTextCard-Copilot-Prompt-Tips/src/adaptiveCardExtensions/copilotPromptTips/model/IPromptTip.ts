/** One prompt tip, as read from the SharePoint list or from the sample data. */
export interface IPromptTip {
  /** Short name of the tip, shown on the card. List column: Title. */
  title: string;
  /** Where the prompt is used, for example "Outlook" or "Copilot Chat". List column: Category. */
  category: string;
  /** The prompt itself, to copy into Copilot. List column: PromptText. */
  prompt: string;
  /** One or two sentences on why the prompt works. List column: WhyItWorks. */
  whyItWorks: string;
}
