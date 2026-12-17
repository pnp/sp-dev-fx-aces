import { IPropertyPaneConfiguration, PropertyPaneTextField, PropertyPaneToggle } from '@microsoft/sp-property-pane';
import * as strings from 'CopilotPromptTipsAdaptiveCardExtensionStrings';

export class CopilotPromptTipsPropertyPane {
  public getPropertyPaneConfiguration(useSampleData: boolean): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('title', { label: strings.TitleFieldLabel }),
                PropertyPaneToggle('useSampleData', {
                  label: strings.UseSampleDataFieldLabel,
                  onText: strings.UseSampleDataOn,
                  offText: strings.UseSampleDataOff
                }),
                PropertyPaneTextField('listTitle', {
                  label: strings.ListTitleFieldLabel,
                  description: strings.ListTitleFieldDescription,
                  disabled: useSampleData
                }),
                PropertyPaneTextField('copilotUrl', {
                  label: strings.CopilotUrlFieldLabel,
                  description: strings.CopilotUrlFieldDescription
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
