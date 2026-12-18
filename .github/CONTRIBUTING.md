# Contribution Guidance

If you'd like to contribute to this repository, please read the following guidelines. Contributors are more than welcome to share their learnings with others in this centralized location.

## Code of Conduct

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information, see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

Remember that this repository is maintained by community members who volunteer their time to help. Be courteous and patient.

## Question or Problem?

Please do not open GitHub issues for general support questions as the GitHub list should be used for feature requests and bug reports. This way we can more easily track actual issues or bugs from the code and keep the general discussion separate from the actual code.

If you have questions about how to use SharePoint Framework or any of the provided samples, please use the following locations.

* [SharePoint Developer Space](http://aka.ms/SPPnP-Community) at <http://techcommunity.microsoft.com>
* [SharePoint Stack Exchange](http://sharepoint.stackexchange.com/) with 'spfx' tag

## Community calls and demos

Join our [weekly community calls](https://aka.ms/community/calls) for Copilot, Microsoft 365, and Power Platform updates. Everyone is welcome.

If you would like to share your learnings and get input from the community, [sign up for a demo](https://aka.ms/community/request/demo).

## Typos, Issues, Bugs and contributions

Whenever you are submitting any changes to the SharePoint repositories, please follow these recommendations.

* Always fork the repository to your own account before making your modifications
* Do not combine multiple changes to one pull request. For example, submit any samples and documentation updates using separate PRs
* If your pull request shows merge conflicts, make sure to update your local main to be a mirror of what's in the main repo before making your modifications
* If you are submitting multiple samples, please create a specific PR for each of them
* If you are submitting typo or documentation fix, you can combine modifications to single PR where suitable

## Sample Naming and Structure Guidelines

When you submit a new sample, please follow these guidelines:

* Each sample must be placed in its own folder under the `samples` folder
* The naming convention should include 'ACETemplateType-Sample-Name' (e.g. PrimaryTextCard-My-Sample)
* Your sample folder must include the following content:
  * Your solution's source code
  * An `assets` folder containing screenshots and an `assets/sample.json` file based on the [sample metadata template](../samples/sample-metadatatemplate.json). The metadata must validate against the [metadata schema](../templates/metadata-schema.json).
  * A sample-root `README.md` file based on the provided template
* You must only submit samples for which you have the rights to share. Make sure that you asked for permission from your employer and/or clients before committing the code to an open-source repository, because once you submit a pull request, the information is public and _cannot be removed_.

### Sample Folder

* When submitting a new sample solution, please name the sample solution folder accordingly
* Folder should start by identifying ACE template used - like `BasicCard-`, `ImageCard-`, `PrimaryTextCard-`
* Do not use words such as `sample`, `ace` or `wp` in the folder or sample name - these are samples for Adaptive Card Extensions
* If your solution is demonstrating multiple technologies, please use functional terms as the name for the solution folder - like `graph`
* Do not use period/dot in the folder name of the provided sample

### Source Code

* For security reasons, we do not accept pull requests containing `.sppkg` files. We only accept source code files for applications.
* Make sure to place the root of your solution's source code in the sample folder

### README.md

* You will need to have a sample-root `README.md` file for your contribution, which is based on [the provided template](../samples/README-template.md). Please copy this template to your sample folder and update it accordingly. Your `README.md` must be named exactly `README.md` -- with capital letters -- as this is the information we use to make your sample public.
* You will need to have a screenshot picture of your sample in action in the `README.md` file ("pics or it didn't happen"). The preview image must be located in the `assets` folder in the root of your sample folder.
  * All screen shots must be located in the `assets` folder. Do not point to your own repository or any other external source
* Your sample-root `README.md` must end with the following transparent tracking image, which is used to track how many visits each sample receives in GitHub:

  ```html
  <img src="https://m365-visitor-stats.azurewebsites.net/sp-dev-fx-aces/{sample-path}" />
  ```

* Replace `{sample-path}` with the repository-relative path to your sample folder. For example, a sample named `react-todo` in the `samples` folder must use `https://m365-visitor-stats.azurewebsites.net/sp-dev-fx-aces/samples/react-todo`.
* If you find an existing sample which is similar to yours, please extend the existing one rather than submitting a new similar sample
  * When you update existing samples, please update also `README.md` file accordingly with information on provided changes and with your author details
* Make sure to document each function in the `README.md`
* If you include your social media information under **Authors** in the **Solution** section, we'll use this information to promote your contribution on social media, blog posts, and community calls.
  * Try to use the following syntax:

    ```md
    folder name | Author Name ([@yourtwitterhandle](https://twitter.com/yourtwitterhandle))
    ```

* If you include your company name after your name, we'll try to include your company name in blog posts and community calls.
  * Try to use the following syntax:

    ```md
    folder name | Author Name ([@yourtwitterhandle](https://twitter.com/yourtwitterhandle)), Company Name
    ```

* For multiple authors, please provide one line per author
* If you prefer to not use social media or disclose your name, we'll still accept your sample, but we'll assume that you don't want us to promote your contribution on social media.

### Assets

* To help people make sense of your sample, make sure to always include at least one screenshot of your solution in action. People are more likely to click on a sample if they can preview it before installing it.
* Please provide a high-quality screenshot
* If possible, use a resolution of **1920x1080**
* You can add as many screen shots as you'd like to help users understand your sample without having to download it and install it.
* You can include animated images (such as `.gif` files), but you must provide at least one static `.png` file
  * There is no need to include the steps where you find your ace and add it to a page. Just get to the good stuff!

### Automated metadata validation

The **Sample validation** workflow validates every existing `samples/*/assets/sample.json` and `scenarios/*/assets/sample.json` against the [metadata schema](../templates/metadata-schema.json), including dates and every author, thumbnail, and reference. Metadata files must contain a non-empty array, and sample names must be unique across both folders.

The workflow runs on metadata and validator changes in pull requests and pushes to `main`, and can also be started manually. It uses a read-only token on Ubuntu, does not execute sample build scripts, and does not require secrets, an AI model, or an external validation service. Errors are reported in the workflow logs rather than posted as PR comments. Sample compilation remains in the separate **Build sample PR** workflow.

To run the same checks locally with Node.js 22 or later:

```shell
npm --prefix .github/scripts ci --ignore-scripts
npm --prefix .github/scripts test
npm --prefix .github/scripts run validate:samples
```

## Submitting Pull Requests

> If you aren't familiar with how to contribute to open-source repositories using GitHub, or if you find the instructions on this page confusing, [sign up](https://forms.office.com/Pages/ResponsePage.aspx?id=KtIy2vgLW0SOgZbwvQuRaXDXyCl9DkBHq4A2OG7uLpdUREZVRDVYUUJLT1VNRDM4SjhGMlpUNzBORy4u) for one of our [Sharing is Caring](https://pnp.github.io/sharing-is-caring/#pnp-sic-events) events. It's completely free, and we'll guide you through the process.

Here's a high-level process for submitting new samples or updates to existing ones.

1. Fork this repository [pnp/sp-dev-fx-aces](https://github.com/pnp/sp-dev-fx-aces) to your GitHub account
2. Create a new branch from the `main` branch in your fork
3. Add and commit your changes using a descriptive commit message
4. Push your contribution branch to your fork
5. Open a pull request from your contribution branch to the `main` branch in `pnp/sp-dev-fx-aces`
6. Complete the provided pull request template with the requested details
7. Sign the Contributor License Agreement when prompted (see below)

Before you submit your pull request consider the following guidelines:

* Search [GitHub](https://github.com/pnp/sp-dev-fx-aces/pulls) for an open or closed Pull Request
  which relates to your submission. You don't want to duplicate effort.
* Make sure you have a link in your local cloned fork to the [pnp/sp-dev-fx-aces](https://github.com/pnp/sp-dev-fx-aces):

  ```shell
  # check if you have a remote pointing to the Microsoft repo:
  git remote -v

  # if you see a pair of remotes (fetch & pull) that point to https://github.com/pnp/sp-dev-fx-aces, you're ok... otherwise you need to add one

  # add a new remote named "upstream" and point to the Microsoft repo
  git remote add upstream https://github.com/pnp/sp-dev-fx-aces.git
  ```

* Make your changes in a new git branch:

  ```shell
  git checkout -b PrimaryTextCard-MySample main
  ```

* Ensure your fork is updated and not behind the upstream **sp-dev-fx-aces** repo. Refer to these resources for more information on syncing your repo:
  * [GitHub Help: Syncing a Fork](https://help.github.com/articles/syncing-a-fork/)
  * [Keep Your Forked Git Repo Updated with Changes from the Original Upstream Repo](http://www.andrewconnell.com/blog/keep-your-forked-git-repo-updated-with-changes-from-the-original-upstream-repo)
  * For a quick cheat sheet:

    ```shell
    # assuming you are in the folder of your locally cloned fork....
    git checkout main

    # assuming you have a remote named `upstream` pointing official **sp-dev-fx-aces** repo
    git fetch upstream

    # update your local main to be a mirror of what's in the main repo
    git pull --rebase upstream main

    # switch to your branch where you are working, say "PrimaryTextCard-MySample"
    git checkout PrimaryTextCard-MySample

    # update your branch to update its fork point to the current tip of main and put your changes on top of it
    git rebase main
    ```

* Push your branch to GitHub:

  ```shell
  git push origin PrimaryTextCard-MySample
  ```

## Merging your Existing GitHub Projects with this Repository

If the sample you wish to contribute is stored in your own GitHub repository, you can use the following steps to merge it with this repository:

* Fork the `sp-dev-fx-aces` repository from GitHub
* Create a local git repository

    ```shell
    md sp-dev-fx-aces
    cd sp-dev-fx-aces
    git init
    ```

* Pull your forked copy of `sp-dev-fx-aces` into your local repository

    ```shell
    git remote add origin https://github.com/yourgitaccount/sp-dev-fx-aces.git
    git pull origin main
    git checkout -b PrimaryTextCard-MySample
    ```

* Pull your other project from GitHub into the `samples` folder of your local copy of `sp-dev-fx-aces`

    ```shell
    git subtree add --prefix=samples/projectname https://github.com/yourgitaccount/projectname.git main
    ```

* Push the changes up to your forked repository

    ```shell
    git push origin PrimaryTextCard-MySample
    ```

## Signing the CLA

Before we can accept your pull requests you will be asked to sign electronically Contributor License Agreement (CLA), which is a pre-requisite for any contributions all PnP repositories. This will be one-time process, so for any future contributions you will not be asked to re-sign anything. After the CLA has been signed, our PnP core team members will have a look at your submission for a final verification of the submission. Please do not delete your development branch until the submission has been closed.

You can find Microsoft CLA from the following address - <https://cla.microsoft.com>.

Thank you for your contribution.

> Sharing is caring.

<img src="https://m365-visitor-stats.azurewebsites.net/sp-dev-fx-aces/.github/CONTRIBUTING.md" />
