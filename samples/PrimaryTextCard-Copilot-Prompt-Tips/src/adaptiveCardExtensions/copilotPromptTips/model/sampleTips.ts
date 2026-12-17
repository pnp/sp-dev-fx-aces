import { IPromptTip } from './IPromptTip';

/**
 * Sample tips, used until the card is pointed at a list. They are generic examples written for
 * this sample; replace them with tips from your own adoption programme.
 */
export const sampleTips: IPromptTip[] = [
  {
    title: 'Summarise a long thread',
    category: 'Outlook',
    prompt: 'Summarise this email thread in five bullet points. Put decisions first, then open questions, and name who owns each open question.',
    whyItWorks: 'It sets the length, the order and what to pull out, so the summary is ready to act on.'
  },
  {
    title: 'Catch up on a meeting',
    category: 'Teams',
    prompt: 'What decisions were made in this meeting, and what was I asked to do? List my actions with any deadline that was mentioned.',
    whyItWorks: 'Asking for decisions and your own actions skips the parts of the discussion you do not need.'
  },
  {
    title: 'Draft for a named audience',
    category: 'Word',
    prompt: 'Draft a one-page project update from the attached status report for the steering committee. Keep it factual and end with the two decisions we need from them.',
    whyItWorks: 'Naming the source, the reader, the length and the ending gives Copilot everything a colleague would ask for.'
  },
  {
    title: 'Find the change in the numbers',
    category: 'Excel',
    prompt: 'Show the three products with the largest change in sales between the last two quarters, and add a column with the percentage change.',
    whyItWorks: 'It asks one precise question and says what to add, instead of "analyse this data".'
  },
  {
    title: 'Rewrite for a new reader',
    category: 'Copilot Chat',
    prompt: 'Rewrite this paragraph for a new employee with no technical background. Keep it under 80 words and keep every number as it is.',
    whyItWorks: 'A clear reader and a word limit change the result more than "make it simpler", and the last sentence protects the facts.'
  },
  {
    title: 'Get a second opinion on your draft',
    category: 'Copilot Chat',
    prompt: 'Read this draft as a sceptical reader. List the three weakest claims and what evidence would make each one convincing.',
    whyItWorks: 'Giving Copilot a critical role gets you specific weaknesses instead of general praise.'
  },
  {
    title: 'Prepare for a conversation',
    category: 'Copilot Chat',
    prompt: 'From my emails and meetings of the last two weeks about the website project, list what I should know before my meeting with the project sponsor, and three questions I should ask.',
    whyItWorks: 'It sets the topic, the time window and the output, so Copilot searches the right work and returns something you can use.'
  }
];
