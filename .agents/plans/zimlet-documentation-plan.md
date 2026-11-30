# Zimlet documentation plan

This file is an internal index of the Zimlet developer guide (Antora / AsciiDoc site in `zimlet-cli/documentation/`). It is not published. It lists every page of the guide with its id, file, title and status, and it gives the purpose of each part. The pages themselves are the source of truth for their content: the sections, sources and examples of a page are in the page, not here.

- Section 1 is the index: one line for each page, grouped by part.
- Section 2 explains how to add or update a page.
- [zimlet-documentation-claims.md](./zimlet-documentation-claims.md) lists the open claims: claims that could not be run or confirmed yet, and their status.

Writing rules for every page are in [write-doc.md](../rules/write-doc.md). Review rules are in [review-doc.md](../rules/review-doc.md). Rules for the Zimlet code shown in the guide are in [authoring.md](../rules/authoring.md), and for packaging and deployment steps in [packaging-deployment.md](../rules/packaging-deployment.md). Do not repeat them here.

Use the [zimlet-cli reference index](../../AGENTS.md#topic-to-file-map) and the [zm-x-web Zimlet materials index](../../../zm-x-web/.agents/zimlet/reference/zimlet.md) to find internal reference material while writing. Follow the topic-specific sources they link to, but do not link to these agent files in the published guide.

## 1. Guide structure and page index

### 1.1 Who reads the guide and how they move through it

The guide is organised around what a partner does, in the order they do it: understand, set up, build a first Zimlet, build real features, ship, look things up, get unstuck.

| Reader goal                                        | Route through the guide                                                                   |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Decide whether a Zimlet fits my need               | P01, P03                                                                                  |
| Try one quickly                                    | P03 to P06                                                                                |
| Build a production Zimlet                          | Part 1, then Part 2, then P12 (its steps to build from a requirement) and the recipes of Part 3, add features from Part 4, then Part 5 |
| Deploy a Zimlet someone else built (administrator) | P29, then P36                                                                             |
| Look something up                                  | Part 6                                                                                    |
| Something does not work                            | P36, then P26 and P37                                                                     |
| Update a Zimlet to the latest release (breaking changes) | P44, then P36                                                                       |

### 1.2 Conventions

- **One home per topic.** Every fact lives on one page. Other pages link to it. Where two pages touch the same topic, the split is: _concept and fundamentals pages_ explain how something works, _recipes_ (Part 3) show a complete working result for a goal, _feature guides_ (Part 4) cover the options of one area, and _reference_ (Part 6) holds the complete lookup tables. A page does not repeat a table or example that another page owns.
- **Entry page for every group.** Each top-level group of the navigation has an entry page that introduces it and lists its pages with a one-line summary (rule in `write-doc.md` section 1). P12, P45 to P50 are the entry pages of Part 3 and of Parts 1, 2, 4, 5, 6 and 7. Part 0 is the home page P01.
- **Page types** follow [doc-guide/types.md](../rules/doc-guide/types.md) section 3: Concept, Task, Reference, Troubleshooting. A _recipe_ is a Task page that ends in a complete working Zimlet feature.
- **Status values:** `Not started` · `Drafted` · `Reviewed`. Only the `review-doc` prompt sets `Reviewed`, when a review finds no Blocking issue.
- **Page ids** (`P01` …) are permanent labels used for cross references in this file only. They were assigned in reading order. Do not renumber when a page moves or is dropped, except for the pages of a group that has not been reviewed yet, whose ids may be reassigned to match the order; add new pages with the next free id. A group of pages keeps one plan entry and one status for each page, and the entry page of the group is the parent. `P43.2` (a styles page) and `P43.3` (a cache page) and `P43.7` (a utilities page) are retired and not reused. A child id is `<parent id>.<n>`, such as `P43.1`, numbered in reading order from 1. Add a new child with the next free number under its parent. `P12.1.6` (a message header button recipe) is retired and not reused: its follow up use case moved to P12.1.5. `P02` and `P19` are retired and not reused (P19, a sample Zimlet page, was dropped: examples come from existing Zimlets in `zm-modern-zimlets`). `P13` to `P18` are retired and not reused: their recipe pages became the children `P12.1` to `P12.6` of P12. File names refer to `modules/ROOT/pages/`.
- **Each part states its purpose.** A page must match the purpose of the part it is in (rule in `write-doc.md` section 2).

### Part 0 – Welcome

_Purpose: orient the reader: what a Zimlet is, who the guide is for and where to start. Plain words, no API detail, no step-by-step instructions._

- **P01 `index.adoc` – Zimlet developer guide** (Drafted)

### Part 1 – Get started

_Purpose: take a newcomer from nothing to a working first Zimlet. Give only what the next step needs: a short mental model, requirements, setup and one tutorial. No internals, option catalogues or alternatives._

- **P45 `getting-started.adoc` – Getting started** (Drafted)
- **P03 `getting-started/concepts.adoc` – How Zimlets work** (Drafted)
- **P04 `getting-started/prerequisites.adoc` – Prerequisites** (Drafted)
- **P05 `getting-started/setup-environment.adoc` – Set up your machine** (Drafted)
- **P06 `getting-started/quickstart.adoc` – Your first Zimlet** (Drafted)

### Part 2 – Fundamentals

_Purpose: teach what every Zimlet author must understand, one topic per page. Give the depth needed to build correctly, and explain a mechanism only where it changes what the author writes. Complete working results for a goal belong in Part 3; option lists and lookup tables belong in Parts 4 and 6._

- **P46 `fundamentals.adoc` – Fundamentals** (Drafted)
- **P07 `fundamentals/project-structure.adoc` – Project structure** (Drafted)
- **P41** (moved: the page is now P31.1 `reference/files/package-json.adoc`; the number is kept so that no page is renumbered)
- **P08 `fundamentals/factory-and-lifecycle.adoc` – Factory and lifecycle** (Drafted)
- **P11 `fundamentals/host-context.adoc` – The context object** (Drafted)
- **P09 `fundamentals/extending-the-ui.adoc` – Extension points** (Drafted)
- **P10 `fundamentals/shared-libraries.adoc` – Shared libraries** (Drafted)

### Part 3 – Build by goal

_Purpose: give complete, working, reusable recipes that combine the fundamentals into a Zimlet feature a partner actually wants. Each recipe is a task: goal, steps, expected result, how to verify. Explain mechanics by linking to the Part 2 and Part 4 page that owns them. Confirm every registration key and slot against the catalog and real code before documenting it._

- **Host components and actions the recipes must cover.** The recipes teach the Zimbra components and host actions that active Zimlets use most, so a reader sees how they are used in a real feature. The list below comes from a count of the imports and calls in the active sources of `zm-modern-zimlets` and `zm-cloudsuite-zimlets` (the number is the count of Zimlets that use the item). Do not follow it blindly: confirm each item in the host before you use it, and replace one that no longer fits.
  - Components: `ActionMenuItem` (18), `Button` (19), `Icon` (19), `ModalDialog` (11), `TextInput` (10), `MenuItem` (8), `ChoiceInput` (8), `ActionMenuGroup` (7), `Spinner` (6), `ActionButton` (5), `NakedButton` (4), `ConfirmModalDialog` (4), `WarningBanner` (2), `Popover` (2).
  - Actions of the Modern UI: `notifications.notify` (15) and `zimlets.addModal` with `zimlets.removeModal` (11). They are documented on the `actions` reference page (P43.4.1.6); link to its entries (`notify`, `add-modal`, `remove-modal`) instead of repeating them.
  - Coverage rule: across the recipes of Part 3 (the slot recipes P12.1.x, P12.2, P12.3 with its children, and P12.4 to P12.6), every item above appears in at least one example. An example uses only the items that its use case needs; do not add an item to an example to meet the list.
  - Explanation rule: the recipe page that first uses an item (in the order of the pages in this plan) explains it in its own subsection, with a heading that names the item (for example `== The ModalDialog component`): what it is for, when to choose it, the props or arguments that the example uses (checked in the host source) and a link to its entry in the shared components inventory (P32; a link to a page that is not written yet has no anchor). A later recipe that uses the item links to that subsection and does not explain it again.
- **P12 `build-by-goal.adoc` – Build by goal** (Drafted)
- **P12.1 (no page) – Add content to a screen that exists** (Dropped as a page)
  - **P12.1.1 `build-by-goal/recipe-app-content.adoc` – Run an app-wide feature** (Drafted)
  - **P12.1.2 `build-by-goal/recipe-gear-and-settings-menu.adoc` – Add menu items to the app** (Drafted)
  - **P12.1.3 `build-by-goal/recipe-search-bar.adoc` – Extend the search bar** (Drafted)
  - **P12.1.4 `build-by-goal/recipe-message-banner.adoc` – Show a message banner** (Drafted)
  - **P12.1.5 `build-by-goal/recipe-mail-action-menu.adoc` – Add a mail menu item** (Drafted)
  - **P12.1.7 `build-by-goal/recipe-composer.adoc` – Add to the composer** (Drafted)
  - **P12.1.8 `build-by-goal/recipe-calendar-event-menu.adoc` – Add an event action** (Drafted)
  - **P12.1.9 `build-by-goal/recipe-appointment-field.adoc` – Enhance the event location field** (Drafted)
  - **P12.1.10 `build-by-goal/recipe-contact-hover-card.adoc` – Enhance contact cards** (Drafted)
  - **P12.1.11 `build-by-goal/recipe-briefcase-file-actions.adoc` – Add a Briefcase action** (Drafted)
  - **P12.1.12 `build-by-goal/recipe-sidebar-widget.adoc` – Add a sidebar widget** (Drafted)
  - **P12.1.13 `build-by-goal/recipe-partner-mail.adoc` – Mark senders** (Drafted)
  - **P12.1.14 `build-by-goal/recipe-calendar-subscription.adoc` – Subscribe to a calendar** (Drafted)
  - **P12.1.15 `build-by-goal/recipe-attachment-destination.adoc` – Save attachment dialog** (Drafted)
  - **P12.1.16 `build-by-goal/recipe-policy-rollout.adoc` – Hide items with a notice** (Drafted)
- **P12.2 `build-by-goal/recipe-tab-and-route.adoc` – Add a tab and a screen** (Drafted)
- **P12.3 `build-by-goal/recipe-settings.adoc` – Add a settings** (Drafted)
  - **P12.3.1 `build-by-goal/recipe-settings/new-section.adoc` – Add a section to the Settings dialog** (Drafted)
  - **P12.3.2 `build-by-goal/recipe-settings/existing-section.adoc` – Add a control to a built-in settings page** (Drafted)
- **P12.4 `build-by-goal/recipe-message-processing.adoc` – Transform messages** (Drafted)
- **P12.5 `build-by-goal/recipe-server-data.adoc` – Manage server data** (Drafted)
- **P12.6 `build-by-goal/recipe-app-events.adoc` – React to app events** (Drafted)
- **P12.7 (no page) – Build a Zimlet from a requirement** (Dropped as a page)

### Part 4 – Go deeper

_Purpose: cover the options and details of one feature area per page, for authors who already built a first Zimlet. Do not repeat complete recipes from Part 3._

- **P47 `go-deeper.adoc` – Go deeper** (Drafted)
- **P20 `go-deeper/server-data.adoc` – Server data** (Drafted)
- **P20.1 `go-deeper/server-data/data-hooks.adoc` – Data hooks** (Drafted)
- **P20.2 `go-deeper/server-data/batch-client.adoc` – Batch client** (Drafted)
- **P20.3 `go-deeper/server-data/fetch.adoc` – Call a server API with fetch** (Drafted)
- **P20.4 `go-deeper/redux.adoc` – Shared state with Redux** (Drafted)
- **P20.5 `go-deeper/server-data/zimlet-configuration.adoc` – Zimlet configuration** (Drafted)
- **P20.6 `go-deeper/server-data/metadata.adoc` – Mailbox metadata** (Drafted)
- **P20.7 `go-deeper/platform-checks.adoc` – Platform checks** (Drafted)
- **P21 `go-deeper/app-events.adoc` – App events** (Drafted)
- **P22 `go-deeper/styling.adoc` – Styling** (Drafted)
- **P22.1 `go-deeper/styling/write-and-scope-styles.adoc` – Write and scope styles** (Drafted)
- **P22.2 `go-deeper/styling/shared-styles.adoc` – Style library** (Drafted)
- **P23 `go-deeper/localization.adoc` – Localization** (Drafted)
- **P24 `go-deeper/security-and-best-practices.adoc` – Security and best practices** (Drafted)
- **P25 `go-deeper/advanced.adoc` – Advanced topics** (Drafted)

### Part 5 – Run, package, deploy

_Purpose: tasks for running, checking, packaging and deploying a Zimlet, each with a way to check the result. Explain internals only when they explain a failure._

- **P48 `run-package-deploy.adoc` – Run, package, deploy** (Drafted)
- **P26 `run-package-deploy/run-and-debug.adoc` – Run and debug** (Drafted)
- **P27** (removed: the testing page is dropped from the guide; the number is kept so that no page is renumbered)
- **P42 `run-package-deploy/lint-your-code.adoc` – Lint** (Drafted)
- **P28 `run-package-deploy/build-and-package.adoc` – Build and package** (Drafted)
- **P29 `run-package-deploy/deploy.adoc` – Deploy a Zimlet** (Drafted)

### Part 6 – Reference

_Purpose: complete facts for lookup, no tutorial text. Every API, property, option, command, hook, component and constant follows the member template of [doc-guide/types.md](../rules/doc-guide/types.md) section 3 (introduction, signature, parameters or props or options, returns, usage notes, example, next step), under a group page that lists its members. The file references (P31 and its children) are the exception and keep one page for each file. The CLI reference (P30) is the other exception: one group page documents its four commands as sections. A page of this part that has no member pages yet is not finished: add them to this plan first, with the next free ids under their group._

- **P49 `reference.adoc` – Reference** (Drafted)
- **P30 `reference/cli.adoc` – CLI reference** (Drafted)
- **P30.1 to P30.4** (removed: the four command pages are now sections of P30; the numbers are kept so that no page is renumbered)
- **P31 `reference/files.adoc` – Files** (Drafted)
- **P31.1 `reference/files/package-json.adoc` – The package.json file** (Drafted)
- **P31.2** (removed: the dependency inventory is now a part of the Dependencies section of P31.1; the number is kept so that no page is renumbered)
- **P31.3 `reference/files/descriptor.adoc` – Descriptor XML** (Drafted)
- **P31.4 `reference/files/config-template.adoc` – config_template.xml** (Drafted)
- **P31.5 `reference/files/zimlet-config.adoc` – zimlet.config.js** (Drafted)
- **P31.6 `reference/files/strings.adoc` – en_US.json** (Drafted)
- **P43 `reference/context.adoc` – Context** (Drafted)
- **P43.1 `reference/context/plugins.adoc` – Plugins** (Drafted)
- **P43.1.1 `reference/context/plugins/register.adoc` – register** (Drafted)
- **P43.1.2 `reference/context/plugins/unregister.adoc` – unregister** (Drafted)
- **P43.1.3 `reference/context/plugins/unregister-all.adoc` – unregisterAll** (Drafted)
- **P43.4 `reference/context/store.adoc` – Store** (Drafted)
- **P43.4.1 `reference/context/store/zimlet-redux.adoc` – Zimlet state** (Drafted)
- **P43.4.1.1 `reference/context/store/zimlet-redux/inject-async-reducer.adoc` – injectAsyncReducer** (Drafted)
- **P43.4.1.2 `reference/context/store/zimlet-redux/add-actions.adoc` – addActions** (Drafted)
- **P43.4.1.3 `reference/context/store/zimlet-redux/remove-actions.adoc` – removeActions** (Drafted)
- **P43.4.1.4 `reference/context/store/zimlet-redux/add-selectors.adoc` – addSelectors** (Drafted)
- **P43.4.1.5 `reference/context/store/zimlet-redux/remove-selectors.adoc` – removeSelectors** (Drafted)
- **P43.4.1.6 `reference/context/store/zimlet-redux/actions.adoc` – actions** (Drafted)
- **P43.4.1.7 `reference/context/store/zimlet-redux/selectors.adoc` – selectors** (Drafted)
- **P43.4.2 `reference/context/store/get-state.adoc` – getState** (Drafted)
- **P43.4.3 `reference/context/store/dispatch.adoc` – dispatch** (Drafted)
- **P43.4.4 `reference/context/store/subscribe.adoc` – subscribe** (Drafted)
- **P43.5 `reference/context/batch-client.adoc` – Batch client** (Drafted)
- **P43.5.1** (removed: `zimbraBatchClient.accountInfo()` is deprecated and has an entry on P43.10; the number is kept so that no page is renumbered)
- **P43.5.2 `reference/context/batch-client/json-request.adoc` – jsonRequest** (Drafted)
- **P43.5.3 `reference/context/batch-client/origin.adoc` – origin** (Drafted)
- **P43.5.4 `reference/context/batch-client/resolve.adoc` – resolve** (Drafted)
- **P43.6 `reference/context/zimlets.adoc` – Zimlet manager** (Drafted)
- **P43.6.1 to P43.6.3 and P43.6.6** (dropped: `on`, `off`, `emit` and custom events have no page; the numbers are kept so that no page is renumbered)
- **P43.6.4 `reference/context/zimlets/zimlets-initialized.adoc` – zimlets-initialized** (Drafted)
- **P43.6.5 `reference/context/zimlets/plugins-changed.adoc` – plugins::changed** (Drafted)
- **P43.6.7 `reference/context/zimlets/invoke-plugin.adoc` – invokePlugin** (Drafted)
- **P43.6.8 `reference/context/zimlets/is-slot-active.adoc` – isSlotActive** (Drafted)
- **P43.8 `reference/context/keyboard-shortcuts.adoc` – Keyboard shortcuts** (Drafted)
- **P43.8.1 `reference/context/keyboard-shortcuts/key-bindings.adoc` – Key bindings** (Drafted)
- **P43.8.1.1 `reference/context/keyboard-shortcuts/key-bindings/get-bindings.adoc` – getBindings** (Drafted)
- **P43.8.1.2 `reference/context/keyboard-shortcuts/key-bindings/add-bindings.adoc` – addBindings** (Drafted)
- **P43.8.1.3 `reference/context/keyboard-shortcuts/key-bindings/remove-bindings.adoc` – removeBindings** (Drafted)
- **P43.8.1.4 `reference/context/keyboard-shortcuts/key-bindings/replace-bindings.adoc` – replaceBindings** (Drafted)
- **P43.8.1.5 `reference/context/keyboard-shortcuts/key-bindings/get-commands-and-sequences.adoc` – getCommandsAndSequences** (Drafted)
- **P43.8.2 `reference/context/keyboard-shortcuts/command-handler.adoc` – Command handler** (Drafted)
- **P43.8.2.1 `reference/context/keyboard-shortcuts/command-handler/add-command-handlers.adoc` – addCommandHandlers** (Drafted)
- **P43.8.2.2 `reference/context/keyboard-shortcuts/command-handler/remove-command-handlers.adoc` – removeCommandHandlers** (Drafted)
- **P43.8.2.3 `reference/context/keyboard-shortcuts/command-handler/get-shortcuts.adoc` – getShortcuts** (Drafted)
- **P43.9 `reference/context/values.adoc` – Single values** (Drafted)
- **P43.9.1 `reference/context/values/zimbra-origin.adoc` – zimbraOrigin** (Drafted)
- **P43.9.2** (removed: `csrfToken` is deprecated and now has an entry on P43.10; the number is kept so that no page is renumbered)
- **P43.9.3 `reference/context/values/meta.adoc` – meta** (Drafted)
- **P43.9.4 `reference/context/values/host-name.adoc` – hostName** (Drafted)
- **P43.10 `reference/context/deprecated.adoc` – Deprecated** (Drafted)
- **P32 `reference/shims.adoc` – Shared modules** (Drafted)
  - **P32.1 `reference/shims/libraries.adoc` – Third-party libraries** (Drafted)
  - **P32.2 `reference/shims/components.adoc` – Components** (Drafted)
    - **P32.2.1 `reference/shims/components/layout.adoc` – Layout** (Drafted)
    - **P32.2.2 `reference/shims/components/menus.adoc` – Menus** (Drafted)
    - **P32.2.3 `reference/shims/components/buttons-and-actions.adoc` – Buttons and actions** (Drafted)
    - **P32.2.4 `reference/shims/components/dialogs.adoc` – Dialogs** (Drafted)
    - **P32.2.5 `reference/shims/components/warnings-and-help.adoc` – Warnings and help** (Drafted)
    - **P32.2.6 `reference/shims/components/form-fields.adoc` – Form fields** (Drafted)
    - **P32.2.7 `reference/shims/components/dates-and-calendars.adoc` – Dates and calendars** (Drafted)
    - **P32.2.11 `reference/shims/components/recipients-and-rich-text.adoc` – Recipients and rich text** (Drafted)
    - **P32.2.8 `reference/shims/components/contacts.adoc` – Contacts** (Drafted)
    - **P32.2.9 `reference/shims/components/signatures-and-files.adoc` – Signatures and files** (Drafted)
    - **P32.2.12 `reference/shims/components/appointment-edit.adoc` – AppointmentEdit** (Drafted)
    - **P32.2.10 `reference/shims/components/navigation.adoc` – Navigation** (Drafted)
  - **P32.3 `reference/shims/hocs.adoc` – Higher-order components (HOCs)** (Drafted)
    - **P32.3.1 `reference/shims/hocs/environment-and-ui-behaviour.adoc` – Environment and UI behaviour** (Drafted)
    - **P32.3.2 `reference/shims/hocs/localization.adoc` – Localization** (Drafted)
    - **P32.3.3 `reference/shims/hocs/composition.adoc` – Composition** (Drafted)
  - **P32.4 `reference/shims/localization.adoc` – Localization (`@zimbra/preact-i18n`)** (Drafted)
  - **P32.5 `reference/shims/blocks.adoc` – Blocks UI kit** (Drafted)
    - **P32.5.1 `reference/shims/blocks/buttons-and-progress.adoc` – Buttons and progress** (Drafted)
    - **P32.5.2 `reference/shims/blocks/dialogs-and-overlays.adoc` – Dialogs and overlays** (Drafted)
    - **P32.5.3 `reference/shims/blocks/form-inputs-and-choices.adoc` – Form inputs and choices** (Drafted)
    - **P32.5.4 `reference/shims/blocks/display-and-layout.adoc` – Display and layout** (Drafted)
    - **P32.5.5 `reference/shims/blocks/behaviour-helpers-and-constants.adoc` – Behaviour helpers and constants** (Drafted)
  - **P32.6 `reference/shims/utilities.adoc` – Utilities** (Drafted)
    - **P32.6.1 `reference/shims/utilities/data-text-and-functions.adoc` – Data, text and functions** (Drafted)
    - **P32.6.2 `reference/shims/utilities/browser-and-app.adoc` – Browser and app** (Drafted)
    - **P32.6.3 `reference/shims/utilities/smime-and-calendar.adoc` – S/MIME and calendar** (Drafted)
  - **P32.7 `reference/shims/hooks.adoc` – Hooks** (Drafted)
    - **P32.7.1 `reference/shims/hooks/environment.adoc` – Environment** (Drafted)
    - **P32.7.2 `reference/shims/hooks/account-and-preferences.adoc` – Account and preferences** (Drafted)
    - **P32.7.3 `reference/shims/hooks/mail.adoc` – Mail** (Drafted)
    - **P32.7.4 `reference/shims/hooks/folders.adoc` – Folders** (Drafted)
    - **P32.7.5 `reference/shims/hooks/briefcase.adoc` – Briefcase** (Drafted)
    - **P32.7.6 `reference/shims/hooks/calendar-and-metadata.adoc` – Calendar and metadata** (Drafted)
  - **P32.8 `reference/shims/constants.adoc` – Constants** (Drafted)
  - **P32.9 `reference/shims/errors-and-platform.adoc` – Errors and platform** (Drafted)
- **P33** (removed: its shim areas moved under P32 as P32.6 to P32.9, `fetch` calls and the batch client are in P20.2, P20.3 and P43.5, and the server proxy and OAuth client have no page yet; the number is kept so that no page is renumbered)
- **P40** (removed: the blocks pages moved under P32 as P32.5; the number is kept so that no page is renumbered)
- **P34 `reference/slots.adoc` – Extension point index** (Drafted)
  - **P34.1 `reference/slots/app-shell.adoc` – App shell** (Drafted)
    - **P34.1.1 `reference/slots/app-shell/navigation-and-tabs.adoc` – Navigation and tabs** (Drafted)
    - **P34.1.2 (no page) – Landing pages** (Dropped as a page)
    - **P34.1.3 `reference/slots/app-shell/app-frame.adoc` – App frame** (Drafted)
    - **P34.1.4 `reference/slots/app-shell/header-menus.adoc` – Header menus** (Drafted)
    - **P34.1.5 `reference/slots/app-shell/ad-slots.adoc` – Ad slots** (Drafted)
    - **P34.1.6 `reference/slots/app-shell/search.adoc` – Search** (Drafted)
    - **P34.1.7 `reference/slots/app-shell/folder-list.adoc` – Folder list** (Drafted)
  - **P34.2 `reference/slots/mail.adoc` – Mail** (Drafted)
    - **P34.2.1 `reference/slots/mail/message-viewer.adoc` – Message viewer** (Drafted)
    - **P34.2.2 `reference/slots/mail/mail-list-and-sidebar.adoc` – Mail list and sidebar** (Drafted)
    - **P34.2.3 `reference/slots/mail/mail-menus-and-actions.adoc` – Mail menus and actions** (Drafted)
    - **P34.2.4 `reference/slots/mail/attachments.adoc` – Attachments** (Drafted)
    - **P34.2.5** (removed: the composer slots moved to P34.9.1 and P34.9.2, because the editor and address field slots render outside Mail; the number is kept so that no page is renumbered)
  - **P34.3 `reference/slots/calendar.adoc` – Calendar** (Drafted)
    - **P34.3.1 `reference/slots/calendar/calendar-view.adoc` – Calendar view** (Drafted)
    - **P34.3.2 `reference/slots/calendar/events-and-appointments.adoc` – Events and appointments** (Drafted)
  - **P34.4 `reference/slots/contacts.adoc` – Contacts** (Drafted)
  - **P34.5 `reference/slots/briefcase.adoc` – Briefcase** (Drafted)
  - **P34.9 `reference/slots/composer.adoc` – Composer and editor** (Drafted)
    - **P34.9.1 `reference/slots/composer/mail-composer.adoc` – Mail composer** (Drafted)
    - **P34.9.2 `reference/slots/composer/editor-and-addresses.adoc` – Editor and address fields** (Drafted)
  - **P34.6 `reference/slots/settings.adoc` – Settings** (Drafted)
  - **P34.7 `reference/slots/content-processors.adoc` – Content processors** (Drafted)
  - **P34.10 `reference/slots/hide-built-in-ui.adoc` – Hide built-in UI** (Drafted)
  - **P34.8 `reference/slots/all-slots.adoc` – All extension points A to Z** (Drafted)
- **P35 `reference/glossary.adoc` – Glossary** (Drafted)

### Part 7 – Help and migration

_Purpose: help a reader who is stuck, has a question, or is moving from Classic Zimlets. Start from the symptom or question, not from the feature._

- **P50 `help-and-migration.adoc` – Help and migration** (Drafted)
- **P36 `help-and-migration/troubleshooting.adoc` – Troubleshooting** (Drafted)
- **P37 `help-and-migration/faq-and-getting-help.adoc` – FAQ and getting help** (Drafted)
- **P38 `help-and-migration/known-limitations-and-gaps.adoc` – Known limitations and gaps** (Drafted)
- **P39 `help-and-migration/classic-vs-modern.adoc` – Classic and Modern Zimlets** (Drafted)
- **P44 `help-and-migration/breaking-changes.adoc` – Breaking changes** (Drafted)

## 2. How to build the guide page by page

For each page:

1. Choose a page whose status is `Not started`, or add a one-line entry for a new page under its part, with the next free id and the status `Not started`.
2. Read the page's entry in section 1 and the purpose of its part. For an existing page, read the page itself. Follow [write-doc.md](../rules/write-doc.md) for structure, examples, diagrams and images. Apply the "one home per topic" convention (section 1.2): link to the page that owns a topic instead of repeating it.
3. Write the page in `modules/ROOT/pages/`. Put examples in `modules/ROOT/examples/`, images in `modules/ROOT/images/` and diagrams in `modules/ROOT/images/diagrams/`.
4. Add the page to `modules/ROOT/nav.adoc`, grouped by the parts of section 1.
5. Verify each claim while you write, section by section, and keep the claim ledger ([doc-guide/claims.md](../rules/doc-guide/claims.md) section 7). Record what cannot be run or confirmed in the [open claims](zimlet-documentation-claims.md), one row per claim mapped to a section id; do not put verification notes in the page.
6. Update the page's status in section 1 to `Drafted`.
7. Optionally run the independent `review-doc` prompt. Only a review that finds no Blocking issue sets `Reviewed`.
