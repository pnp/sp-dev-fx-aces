jest.mock('@microsoft/sp-http', () => ({ SPHttpClient: { configurations: { v1: {} } } }));

import { promptTipsUrl, toPromptTips } from './PromptTipService';

describe('toPromptTips', () => {
  it('maps list columns to tips and trims the text', () => {
    const tips = toPromptTips([{ Title: ' Recap ', Category: 'Teams', PromptText: ' What did I miss? ', WhyItWorks: 'Short.' }]);
    expect(tips).toEqual([{ title: 'Recap', category: 'Teams', prompt: 'What did I miss?', whyItWorks: 'Short.' }]);
  });

  it('skips items without a prompt', () => {
    const tips = toPromptTips([{ Title: 'Empty' }, { Title: 'Blank', PromptText: '   ' }, { Title: 'Kept', PromptText: 'Do this.' }]);
    expect(tips.map(t => t.title)).toEqual(['Kept']);
  });

  it('gives a default title when the item has none', () => {
    expect(toPromptTips([{ PromptText: 'Do this.' }])[0].title).toBe('Prompt tip');
  });
});

describe('promptTipsUrl', () => {
  it('escapes an apostrophe in the list title', () => {
    const url = promptTipsUrl('https://contoso.sharepoint.com/sites/hr/', "Team's tips");
    expect(url).toContain("getbytitle('Team''s%20tips')");
    expect(url.indexOf('https://contoso.sharepoint.com/sites/hr/_api/')).toBe(0);
  });
});
