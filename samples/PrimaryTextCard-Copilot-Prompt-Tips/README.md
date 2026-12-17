# Copilot Prompt Tips

## Summary

A Viva Connections dashboard card that shows one Copilot prompt tip a day. Adoption teams keep the tips in a SharePoint list; the card picks the tip of the day so everyone sees the same one, and the quick view shows the full prompt, why it works, and lets people browse the other tips and open Copilot.

People learn to prompt from good examples they meet at the right moment. The dashboard is where many employees start their day, and a single concrete prompt there does more than a long guide nobody opens. The card reads the list with the signed-in user's own permissions, so no app registration or API permission is needed.

![The card on the dashboard and the quick view with the prompt, why it works, and the Previous, Next and Open Copilot buttons](./assets/preview.png)

## Compatibility

| :warning: Important |
|:---------------------------|
| Every SPFx version is optimally compatible with specific versions of Node.js. In order to be able to build this sample, you need to ensure that the version of Node on your workstation matches one of the versions listed in this section. This sample will not work on a different version of Node.|
|Refer to <https://aka.ms/spfx-matrix> for more information on SPFx compatibility.   |

This sample is optimally compatible with the following environment configuration:

![SPFx 1.23.2](https://img.shields.io/badge/SPFx-1.23.2-green.svg)
![Node.js v22](https://img.shields.io/badge/Node.js-v22-green.svg)
![Toolchain: Heft](https://img.shields.io/badge/Toolchain-Heft-green.svg)
![SharePoint Online](https://img.shields.io/badge/SharePoint-Online-yellow.svg)
![Teams N/A: Untested with Microsoft Teams](https://img.shields.io/badge/Teams-N%2FA-lightgrey.svg "Untested with Microsoft Teams")
![Workbench Hosted](https://img.shields.io/badge/Workbench-Hosted-green.svg)

## Applies to

- [SharePoint Framework](https://aka.ms/spfx)
- [Viva Connections](https://learn.microsoft.com/viva/connections/viva-connections-overview)
- [Microsoft 365 tenant](https://learn.microsoft.com/sharepoint/dev/spfx/set-up-your-developer-tenant)

> Get your own free development tenant by subscribing to [Microsoft 365 developer program](http://aka.ms/o365devprogram)

## Prerequisites

The card works out of the box with seven sample tips. To use your own tips, create a list on the site that hosts the dashboard:

| Column | Internal name | Type | Notes |
| --- | --- | --- | --- |
| Title | `Title` | Single line of text | Short name of the tip, shown on the card |
| Category | `Category` | Single line of text or Choice | Where the prompt is used, for example Outlook, Teams or Copilot Chat |
| Prompt text | `PromptText` | Multiple lines of text (plain text) | The prompt itself. Items without a prompt are skipped |
| Why it works | `WhyItWorks` | Multiple lines of text (plain text) | One or two sentences, shown in the quick view |

Create the columns with these internal names (create each column with the name in the second column first, then rename its display name if you want). Tips rotate in the order of their item ID, one per day, and the day changes at local midnight. Up to 500 tips are read.

Then edit the card, turn off **Use sample tips**, and type the list title (default `Copilot Prompt Tips`). Viewers need read access to the list.

## Solution

| Solution | Author(s) |
| --- | --- |
| PrimaryTextCard-Copilot-Prompt-Tips | [Elliot Margot](https://github.com/OwnOptic) |

## Version history

| Version | Date | Comments |
| --- | --- | --- |
| 1.0 | December 18, 2026 | Initial release |

## Minimal Path to Awesome

- Clone this repository
- Move to the `samples/PrimaryTextCard-Copilot-Prompt-Tips` folder
- In the command line run:
  - `npm install`
  - `npm run build` (runs the unit tests and creates `sharepoint/solution/primary-text-copilot-prompt-tips.sppkg`)
- Upload the package to the app catalog and add the card to a Viva Connections dashboard, or run `npm run start` and add the card in the hosted workbench with the debug manifests loaded

## Features

- Card view with the tip of the day and the app it is for, built with the `PrimaryTextCardView` component card view
- Quick view with the full prompt, why it works, Previous and Next buttons that wrap around, and a button that opens Copilot (the link is configurable)
- Tip of the day chosen from the local calendar date, so everyone sees the same tip on the same day without storing anything
- Tips read from a SharePoint list with `SPHttpClient` and the user's own permissions, with sample tips as the default
- Loading, empty list and error states on the card, including a clear message when the list title is wrong
- Unit tests for the tip selection and the list mapping, run by `npm run build`

## Help

We do not support samples, but this community is always willing to help, and we want to improve these samples. We use GitHub to track issues, which makes it easy for community members to volunteer their time and help resolve issues.

If you're having issues building the solution, please run [spfx doctor](https://pnp.github.io/cli-microsoft365/cmd/spfx/spfx-doctor/) from within the solution folder to diagnose incompatibility issues with your environment.

You can try looking at [issues related to this sample](https://github.com/pnp/sp-dev-fx-aces/issues?q=label%3A%22sample%3A%20PrimaryTextCard-Copilot-Prompt-Tips%22) to see if anybody else is having the same issues.

If you encounter any issues using this sample, [create a new issue](https://github.com/pnp/sp-dev-fx-aces/issues/new).

## Disclaimer

**THIS CODE IS PROVIDED *AS IS* WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**

<img src="https://m365-visitor-stats.azurewebsites.net/sp-dev-fx-aces/samples/PrimaryTextCard-Copilot-Prompt-Tips" />
