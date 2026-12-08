import type { FamilySlug } from "@/shared/site-map";

export const everythingElse = "everything-else";

export type NoteFamily = FamilySlug | typeof everythingElse;

export type Note = {
  commit: string;
  family: NoteFamily;
  summary: string;
  details: readonly string[];
};

export type ReleasePart = { heading: string; notes: readonly Note[] };

export type Release = { version: string; parts: readonly ReleasePart[] };

export const releases: readonly Release[] = [
  {
    version: "0.4.0",
    parts: [
      {
        heading: "Minor changes",
        notes: [
          {
            commit: "557af19",
            family: everythingElse,
            summary:
              "`themeVariables` now checks that a Theme's words read, as `themeSchema` has always asked: at 4.5:1 or better on whatever they sit on.",
            details: [
              "The pairs checked are the text, muted and error colours on the page and on the panel, the words on the primary and error colours and on their hover shades, and the words on a border colour the Theme sets. A field left out is checked at its house value.",
              "A colour a little short is fixed: it is moved toward black or white in steps of 2%, at most a fifth of the way, and the result reports the fix. The page and panel colours are never moved. A Theme that needs more is refused, with one refusal per failing pair naming the pair and the contrast it reaches.",
              'The result gains `outcome`: `"passed"`, `"fixed"` or `"refused"`. An accepted result also carries `fixes`, empty when nothing was fixed, and the new `ThemeFix` type (`{ field, from, to }`) is exported from `bottega-ui/tokens`. `accepted`, `variables` and `refusals` are unchanged.',
              "This changes what some Themes give back. A Theme accepted by 0.3.0 may now come back with a colour changed, or be refused: for example a dark page with no text or muted colour set, since the house ink and grey do not read on it. Set the text, muted and error colours with any dark page.",
            ],
          },
        ],
      },
    ],
  },

  {
    version: "0.3.0",
    parts: [
      {
        heading: "Minor changes",
        notes: [
          {
            commit: "10a546e",
            family: everythingElse,
            summary:
              "Four colour tokens are new, so a host app can change one job of a colour without the others:",
            details: [
              "`--color-ink-edge`: every control border and rule, the focus ring, the solid fill of a pressed or checked control, the highlighted Menu row, the question mark of an open Tooltip and the Sheet's grip.",
              "`--color-on-yellow`: the words and marks on a Line Yellow fill, and selected text in a field.",
              "`--color-on-red`: the words and marks on a Signal Red fill.",
              "`--color-dim`: the layer behind a Dialog and a Sheet.",
              "Nothing is renamed and nothing looks different. Each new token points at the colour it used before (`--color-sign-ink`, or `--color-panel-white` for `--color-on-red`), so a host that overrides Sign Ink on the root still gets matching borders and the same dim. A host that overrides Sign Ink or Panel White on an element inside the page, not on the root, now also sets the new tokens there, because a token that points at another is worked out on the root.",
            ],
          },
          {
            commit: "fae424b",
            family: everythingElse,
            summary:
              "One colour token is new: `--color-on-ink-edge`, the words and marks on an Ink Edge fill.",
            details: [
              "A pressed Button, Carousel arrow and Pager link, a checked Checkbox's mark, the highlighted Menu row and the question mark of an open Tooltip take it.",
              "Nothing is renamed and nothing looks different: the token points at `--color-panel-white`, which those controls used before. A host that overrides Panel White on an element inside the page, not on the root, now also sets this token there.",
              "A Theme works the token out. When it sets a border, text or panel colour, `themeVariables` sends whichever of the text and panel colours reads better on the Ink Edge, so a pale or mid-tone `border.colour` gets dark words where it used to keep white ones. It picks the better of the two and does not check the result: for a few mid-greys, around `#777777`, neither colour reaches 4.5:1.",
            ],
          },
          {
            commit: "da9cc26",
            family: everythingElse,
            summary:
              "Add the Theme to `bottega-ui/tokens`: a small set of values that restyles every component at once.",
            details: [
              "A Theme has ten optional fields: `text.colour`, `text.mutedColour`, `text.fontFamily`, `background.page`, `background.panel`, `border.colour`, `border.radius`, `colours.primary`, `colours.error` and `motion` (`default` or `reduced`). A colour is written as `#rrggbb`, a radius is a whole number from 0 to 12, and a font family is a name from the list the host passes in `fontFamilies`.",
              "`themeVariables` takes any value, so it can be handed an AI's answer or a value read from a URL. Anything that is not a Theme is refused, with `result.refusals` naming each field and the reason (the first twenty). Only an object's own values are read, once each. The CSS value of a font family comes from `fontFamilies`, which is trusted as the host's own code. For an accepted Theme it gives the CSS variables to set on `<html>`, and works out the tokens the Theme does not name: hover shades, the words on the primary and error fills (the more readable of the text and panel colours), the dim behind a dialog, the disabled greys, panel and tag corners, and the values for each motion. A field left out sets nothing. It does not check contrast between the colours a Theme sets; that is for the host.",
              "`themeSchema` gives the same Theme as a JSON Schema with a description on every field, to use as an AI's structured output format.",
            ],
          },
        ],
      },
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "27a0601",
            family: "button",
            summary:
              "A loading Button's mark looks different for a person who has asked for reduced motion.",
            details: [
              "It spanned the whole Button, fading in and out, which on the link variant sat where the underline had been and read as an underlined label. It is now a third of that width, held in the middle of the same faint groove the travelling mark runs along, and still fades in place. Nothing changes when the mark can travel.",
            ],
          },
        ],
      },
    ],
  },
  {
    version: "0.2.1",
    parts: [
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "3e7f452",
            family: everythingElse,
            summary:
              "The package ships a readme: what it is, how to install and set it up, the components it holds and where to change them.",
            details: [],
          },
        ],
      },
    ],
  },
  {
    version: "0.2.0",
    parts: [
      {
        heading: "Minor changes",
        notes: [
          {
            commit: "98a7f67",
            family: everythingElse,
            summary:
              'Add Accordion: `<Accordion>` holding `<AccordionItem value="arrival" title="When will my order arrive?">…</AccordionItem>` gives a stack of titles that each open a panel under themselves.',
            details: [
              "Each title is a heading holding a button that says whether its panel is open, and the open panel is a region named by its title. One panel is open at a time; `multiple` lets several stay open. An item can be `disabled`. `headingLevel` sets the heading each title is, from 2 to 6, 3 by default; `value`, `defaultValue` and `onValueChange` let a host hold which items are open, as a list of their values. A closed panel stays in the page, hidden until found, so its words are in the server's HTML and find-in-page opens the item that holds a match. `classNames` on an item reaches its `item`, `titleHeading`, `title`, `titleText`, `arrow`, `panel` and `content`.",
            ],
          },
          {
            commit: "8bdbbca",
            family: everythingElse,
            summary:
              "Add CodeBlock and the `bottega-ui/highlight` entry point.",
            details: [
              '`<CodeBlock code={code} language="tsx" />` shows code under a header with its language and a Copy button that says Copied and announces it. `lineNumbers`, `startLine`, `highlightedLines`, `addedLines`, `removedLines` and `changes` number lines, mark them, and count added and removed lines in the header. Colour comes from `highlightCode(code, language)`, on the server or in the browser, or from `useHighlightedCode` in a client component, passed as `colouredLines`. Highlighting uses Shiki, an optional peer dependency: install `shiki` to colour code. If the clipboard refuses, the block says so and asks the reader to copy by hand. `bottega-ui/behaviour` also exports `CodeLanguage`, `CodeToken`, `HighlightedLine`, `plainLines` and `isCodeLanguage`, the shapes the highlighter and an ejected CodeBlock share.',
            ],
          },
          {
            commit: "56d247f",
            family: "dialog",
            summary: "Add Dialog and Confirm.",
            details: [
              '`<Dialog trigger={<Button>Rename</Button>} title="Rename this address" actions={…}>…</Dialog>` opens a panel in the middle of the screen, named by its title and described by `description`, with focus on its first field, closed by its close button, Escape, a press outside or a `<DialogClose render={<Button>Cancel</Button>} />`, and focus back on the trigger. `<Confirm … cancel={<Button>Cancel</Button>} confirm={<Button variant="destructive" onClick={remove}>Delete address</Button>} />` asks before a destructive action: focus starts on Cancel, Escape or Cancel says no, and a press outside does nothing.',
            ],
          },
          {
            commit: "6c1282f",
            family: "sheet",
            summary:
              "Add Sheet: a panel that opens over the page from an edge, rising from the bottom on a phone and opening against the start or end side on wider screens.",
            details: [
              '`<Sheet trigger={<Button>Menu</Button>} title="Menu">…</Sheet>` gives a dialog named by its title, with focus on its close button, closed by Escape, the close button, a press outside or a swipe toward its edge, and focus back on the trigger. `closeName` translates the close button\'s name.',
            ],
          },
          {
            commit: "87b351d",
            family: everythingElse,
            summary:
              'Add Table: `<Table caption="Your orders" columns={columns}>` with `TableBody`, `TableRow` and `TableFooter`.',
            details: [
              "Each column is `{ id, label, numeric?, className? }` and draws its own header; each `TableRow` takes `cells`, an object keyed by column id, such as a row fetched from a database. A row that leaves a column out gets an empty cell, so nothing shifts. The first column names each row; the last numeric column is its value. Below 40rem of its own width a table looks like a list, one item per row, and stays a table to screen readers, with each cell carrying its column's name; it never scrolls sideways. `empty` says why a table has no rows.",
            ],
          },
          {
            commit: "24ffa46",
            family: everythingElse,
            summary:
              'Add Tabs: `<Tabs label="About the linen apron" tabs={[{ value: "details", label: "Details", panel: … }, …]} />` gives a named tab list whose arrow keys, Home and End move between tabs and select them, each panel named by its tab.',
            details: [
              "A tab can be `disabled`; `value`, `defaultValue` and `onValueChange` let a host hold the selection. A row wider than its space scrolls sideways and fades at the edge it continues past.",
            ],
          },
          {
            commit: "f0cce13",
            family: everythingElse,
            summary:
              'Add Breadcrumbs: `<Breadcrumbs>` is a navigation landmark named "Breadcrumb" (or by `name`) holding an ordered list, and each `<Breadcrumb href="/orders">Orders</Breadcrumb>` in it is a link.',
            details: [
              '`render` takes a host\'s own link, such as `<Breadcrumb render={<Link href="/orders" />}>`. The last one is marked `<Breadcrumb current>` and is the current page: plain text, not a link. The separators between them are never read out. Below 40rem of their own width only an arrow and the link to the parent page show.',
            ],
          },
          {
            commit: "801e141",
            family: "button",
            summary:
              'Button gains `variant="link"`: a button drawn as underlined text, for actions such as "Resend code" or "Show more".',
            details: [
              "It sits at the height of its text so it reads inside a sentence; its underline thickens on hover and becomes its loading mark while it works, and it loses the underline when disabled. Like destructive, it never takes the forward arrow.",
            ],
          },
          {
            commit: "94ce134",
            family: "button",
            summary:
              'Button can render as a link for navigation: `<Button render={<Link href="/docs" />}>Get started</Button>`.',
            details: [
              "It renders a real link, announced as a link, with the variants and forward arrow of a button and no loading or disabled state.",
            ],
          },
          {
            commit: "cb3e4bd",
            family: everythingElse,
            summary:
              "Add Combobox: a field you type into to find one choice in a long list.",
            details: [
              "Typing keeps the rows whose name holds the typed letters anywhere, ignoring capitals and accents, and marks those letters. Only a row can be chosen; text typed and not chosen is dropped when focus leaves or on Escape. A ✕ clears the choice, and a screen reader is told how many rows match. It joins a `Field` like `Select`, taking `options`, `placeholder`, `value`, `defaultValue`, `onValueChange`, `name` and `required`. Its words can be translated: `noMatches` (`{query}` is the typed text), `matchCount` (`{count}`), `clearName` and `showAllName`.",
            ],
          },
          {
            commit: "eb053f0",
            family: "menu",
            summary: "Add Menu: a list of actions that opens from any button.",
            details: [
              "`MenuItem` runs `onSelect` and closes the menu; it can be `disabled` or `destructive`. `MenuSeparator` splits rows and `MenuGroup` puts rows under a heading. The arrow keys, Home, End and typing a letter move through the rows.",
            ],
          },
          {
            commit: "73f792a",
            family: everythingElse,
            summary:
              "Add Pager: the previous and next links at the foot of a page.",
            details: [
              '`<Pager previous={{ title: "Getting started", href: "/start" }} next={{ title: "Button", href: "/button" }} />` gives a navigation landmark named "Previous and next pages" with a `rel="prev"` and a `rel="next"` link, each showing its direction and that page\'s title. Leave `previous` out on the first page and `next` out on the last, and no link is drawn there; with neither, nothing is rendered. A page is either `{ title, href }` or `{ title, render }`, where `render` is the host\'s router link carrying its own address, such as `render: <Link href="/button" />`. `name`, `previousName` and `nextName` translate the landmark and the direction words. It is two columns from 40rem of its own width and stacked below that. It is not numbered pagination.',
            ],
          },
          {
            commit: "22024c7",
            family: "popover",
            summary:
              "Popover opens without an arrow, 8px from the edge of its button, lined up with that button's start or end edge.",
            details: ["Pass `arrow` to draw one, as Tooltip always does."],
          },
          {
            commit: "a09074b",
            family: "popover",
            summary:
              "Popover has no close button, as most popovers do not; a press outside, its button again or Escape close it.",
            details: [
              "Add `PopoverClose` to turn your own Cancel button into one that closes the popover: `<PopoverClose render={<Button>Cancel</Button>} />`. Tooltip keeps its close button.",
            ],
          },
          {
            commit: "6c279ca",
            family: "popover",
            summary:
              "Add Popover: a panel that opens from any button you pass as `trigger` and holds anything, such as a share form, an account menu or a filter.",
            details: [
              "It looks, lines up and closes like Tooltip. A popover needs a `title` or a `label` to be named, and shows a close button only with `closeButton`. `PopoverBehaviour` takes `description` and `closeButton`; its close button now shows only with `closeButton`, and `children` sit in a plain body while `description` describes the panel. Neither has been released yet.",
            ],
          },
          {
            commit: "ad55596",
            family: everythingElse,
            summary:
              "Type sizes, the mark size and the dim behind a Sheet or dialog are tokens a host can set in its theme: `--text-label` (15px), `--text-body-large` (17px), `--text-panel-title` (22px), `--text-code` (14px), `--spacing-mark` (18px) and `--opacity-dim` (55%).",
            details: [
              "Code in a Code block grows from 13.5px to 14px, so nothing in the package is set below 14px; nothing else looks different until a host changes a token.",
            ],
          },
          {
            commit: "291cf93",
            family: "toast",
            summary:
              "Add Toast: a short message raised with `useToast().add({ title, description, type, action })` under one `ToastProvider`.",
            details: [
              "It sits at the bottom centre of a phone and the bottom right of a wide screen. `type` is `success`, `warning` or `error`, marked by a corner triangle and read out as its name. A toast leaves after 5 seconds, 10 with an action; an error stays. Pointing at it holds it, at most three show at once, every toast has a close button, and F6 moves focus to them.",
            ],
          },
          {
            commit: "21a6e8a",
            family: "tooltip",
            summary:
              "Add Tooltip: a question mark that opens a short note on click or tap, so it works on phones too.",
            details: [
              "It opens below, flips above when there is no room, lines up with the question mark from its start or end corner, and fills the screen width when it fits from neither corner. A click outside, the question mark again, the close button or Escape close it and return focus to the question mark. `PopoverBehaviour` joins `bottega-ui/behaviour`.",
            ],
          },
        ],
      },
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "973bb39",
            family: everythingElse,
            summary:
              "An accordion's titles and panels are set 12px in from each edge, as a List row is, where they were 4px in.",
            details: [
              "A title word too long for its row is hyphenated where the page declares its language.",
            ],
          },
          {
            commit: "5edc8a6",
            family: everythingElse,
            summary:
              "An Accordion title held down turns a deeper grey instead of ink, so a full-width row no longer flashes black on every press.",
            details: [],
          },
          {
            commit: "e088037",
            family: everythingElse,
            summary:
              "Breadcrumbs with no current page show their last link in a narrow container, where they showed nothing.",
            details: [
              "A link's focus ring clears the separators beside it and the row above it, and the back arrow sits on the first line of a parent page whose name wraps.",
            ],
          },
          {
            commit: "934685a",
            family: "menu",
            summary:
              "A menu's group heading is 14px in sentence case at weight 700, where it was 12px in tracked capitals, so nothing in the package is set below 14px or in capitals.",
            details: [],
          },
          {
            commit: "c30487b",
            family: "select",
            summary: "The Select accessibility record gains criterion 1.4.12.",
            details: [
              "Its scan now waits for the list to finish opening, so it checks rules the earlier scan ran too soon to reach.",
            ],
          },
          {
            commit: "a311560",
            family: everythingElse,
            summary:
              "List, Stepper and Carousel can be used in a React Server Component page.",
            details: [
              "List created React context without marking its file as a client module, and Stepper and Carousel handed a function across the server boundary; Next.js failed the build for each.",
            ],
          },
          {
            commit: "4cf6d58",
            family: everythingElse,
            summary:
              "Tabs: Tab from a tab goes straight to the first link or field in its panel, and stops on the panel itself only when the panel has nothing focusable inside.",
            details: [],
          },
          {
            commit: "55b6816",
            family: "toast",
            summary:
              'An error Toast shows a cross in its corner instead of "!", so an error and a warning no longer differ by colour alone.',
            details: [],
          },
          {
            commit: "4f230ff",
            family: "toast",
            summary:
              "Toast draws its ✓ and ! status marks as icons instead of text characters, so they look the same in every font.",
            details: [],
          },
        ],
      },
    ],
  },

  {
    version: "0.1.2",
    parts: [
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "db054dc",
            family: everythingElse,
            summary:
              "Ship each family's scan record, the WCAG criteria its accessibility scan covers, as `dist/accessibility/<name>.json`, named after its test file.",
            details: [],
          },
          {
            commit: "b12a00c",
            family: everythingElse,
            summary:
              "Ship each family's keyboard record beside its scan record: the WCAG criteria its keyboard tests check, with the tests that check each one, as `dist/accessibility/<name>.keyboard.json`.",
            details: [],
          },
        ],
      },
    ],
  },
  {
    version: "0.1.1",
    parts: [
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "0f31987",
            family: everythingElse,
            summary: "Ship the MIT licence file with the package.",
            details: [],
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0",
    parts: [
      {
        heading: "Minor changes",
        notes: [
          {
            commit: "01b374a",
            family: "button",
            summary:
              "Add `forward` to Button for the forward action: it draws an arrow after the label, in the label's colour, which departs by `--motion-arrow-depart` (3px) when the button is hovered or pressed and returns quicker than it left.",
            details: [
              "It stays still on a disabled or loading button and when the person has asked for reduced motion. A destructive button cannot take `forward`.",
            ],
          },
          {
            commit: "33ee122",
            family: "button",
            summary:
              "A loading button keeps its resting fill and shows a loading mark at its bottom, a short segment travelling along a faint groove in the colour of its label, in place of the spinner, so hover and loading no longer share a colour.",
            details: [
              "Under reduced motion the segment is still and spans the button. The `--animate-loading` token and `loading-turn` keyframes are replaced by `--animate-loading-travel`, `--motion-loading-travel` and `loading-travel`; nothing has been released yet, so no host depends on the old names.",
            ],
          },
          {
            commit: "aa91d9c",
            family: "button",
            summary:
              "Add `Button`, with three variants: `quiet` (the default, ink on white), `primary` (Line Yellow, for the one action that moves a person forward) and `destructive` (Signal Red, for an action that destroys something).",
            details: [
              "Every state is designed: hover, keyboard focus, pressed, disabled, and `loading`, which keeps the label, shows a spinner, announces the button as busy and ignores further presses. Classes passed in `className` override the package's own.",
              "Add the `bottega-ui/behaviour` and `bottega-ui/tokens` entry points that an ejected component imports from.",
            ],
          },
          {
            commit: "f37b508",
            family: "carousel",
            summary: "Add Carousel and CarouselSlide.",
            details: [
              'A Carousel is a named carousel region holding a row of slides that scrolls and snaps, one slide wide by default, with swipe on touch. Each CarouselSlide is a group named by its place and label, such as "2 of 4: Pocket", and anything in a slide out of view stays reachable with Tab, which scrolls it into view. Previous and next buttons move one slide at a time and stop at the ends instead of looping. Its position carries the line, as DESIGN.md asks: one stop per slide, travelled in yellow up to the current slide, which takes the double ring, and the line travels as the carousel moves; "Slide 2 of 4" beneath it is announced politely. Nothing moves on a timer, and under reduced motion slides change without scrolling smoothly. `previousName`, `nextName`, `positionName` and `slideName` translate it. A single slide shows no line or buttons; previous and next work from where the carousel really is, so quick presses each count and slides narrower than the carousel are all reached. `slidesName` names the scrolling area. GLOSSARY.md gains Slide. The behaviour layer gains `CarouselBehaviour` and `CarouselSlideBehaviour`.',
            ],
          },
          {
            commit: "686d6f6",
            family: "checkbox",
            summary: "Add Checkbox and CheckboxGroup.",
            details: [
              "A Checkbox renders its box with a label beside it that also checks it, and optional help and error beneath; it can be checked, unchecked or `mixed`, and sends its `name` and `value` with its form. Checked, the box fills with ink and its white check settles in; mixed shows a white dash; a checkbox that loads checked, or checks with reduced motion, shows the mark at once. A CheckboxGroup gives its checkboxes a legend, shared help and error below the choices, like a field, and reports the chosen values; a Checkbox marked `selectsAll` is mixed while some are checked and checks or unchecks every option in `allValues`. A group that is disabled or has an error passes that to every checkbox in it. `selectsAll` only works inside a CheckboxGroup that is given `allValues`. Pressed, a box drops by a pixel. The behaviour layer gains `CheckboxBehaviour` and `CheckboxGroupBehaviour`. GLOSSARY.md gains Mixed.",
            ],
          },
          {
            commit: "cecd039",
            family: "stepper",
            summary:
              'A completed stepper says its steps are done ("All 4 steps done") in its compact position line and in its announcement, instead of naming the last step.',
            details: [
              '`completeName` sets that wording in another language. `positionText="position only"` drops the step name from the compact line when the page heading already names the step.',
            ],
          },
          {
            commit: "43fd92e",
            family: "field",
            summary:
              "When a form submit finds a field's earlier error corrected, the field's message row shows the done mark before the help text, settling in with the arrive timing (still under reduced motion), until the field is invalid again.",
            details: [
              "Clearing an error without a submit, as on a keystroke or a form reset, does not show it, because only a submit confirms the value. A field rendered fresh (for example with a new `key`) starts without it.",
            ],
          },
          {
            commit: "5e0b9d6",
            family: "field",
            summary:
              "A field with help text keeps the help visible and described while it is invalid, with the error in its own row below.",
            details: [
              "Both rows are reserved when the field has help, so nothing shifts when an error appears; such a field is one message row taller than before. A field without help keeps its single row. The error row has its own override, `errorClassName`, and `messageClassName` is renamed `helpClassName`, since it now styles only the help row; a host that passed `messageClassName` must rename it.",
            ],
          },
          {
            commit: "df59d7c",
            family: "field",
            summary:
              "A field keeps `--field-stack-space` (1rem, twice the gap between its label and input) below itself, except the last field in its container, so stacked fields separate and each field's help reads as its own even when a host sets no gap.",
            details: [
              "A host that manages the spacing itself can set the token to 0.",
            ],
          },
          {
            commit: "d8e3f10",
            family: "field",
            summary: "Add `Field` and `TextInput`.",
            details: [
              "A field gives its input a label, help text and an error message. An error marks the input invalid, replaces the help text in a row that is always reserved so nothing shifts, and adds a warning mark. When the field's form is submitted while the field is invalid, the input shakes once, unless the person has asked for reduced motion. A disabled field cannot be reached or typed into.",
            ],
          },
          {
            commit: "2b9fc10",
            family: "list",
            summary: "Add List and ListRow, for display.",
            details: [
              'A List is a named list of rows separated by 2px Disabled Fill rules, never boxed into cards; with no rows it shows its `empty` message instead. Each ListRow has a `title` at weight 700, an optional `detail` beneath it, and an optional trailing `value` and `action` (such as a quiet button); long text wraps. A `selected` row takes the Stone Ground fill and the ink check, hung in a gutter so every title stays aligned, and says "Selected" to assistive technology (`selectedName` translates it). On a Stone Ground page the fill matches the page, so the check alone marks the row. `empty` is required.',
            ],
          },
          {
            commit: "631369f",
            family: everythingElse,
            summary: "Add the package and its one stylesheet.",
            details: [
              "A host app that runs Tailwind CSS v4 imports `bottega-ui/styles.css` once to get the house tokens, the Schibsted Grotesk face and the `focus-ring` utility, and Tailwind then scans the package for the classes its components use.",
            ],
          },
          {
            commit: "247dec0",
            family: "radio-group",
            summary: "Add RadioGroup and Radio.",
            details: [
              "A RadioGroup labels its options with a legend, holds one chosen value (`value`, `defaultValue`, `onValueChange`, and `name` for forms), and takes shared help and error below its options, like a field; with an error the group is invalid. Tab enters the group once, on the chosen option, and leaves it; arrow keys in either direction move, choose and wrap round, skipping a disabled option. Each Radio has a label that also chooses it and optional help of its own. A chosen radio takes the double ring, an ink dot inside its ink ring with a white gap, which settles in with the arrive timing and shows at once under reduced motion. A disabled group disables every option, and a disabled option leaves the Tab order. The behaviour layer gains `RadioGroupBehaviour` and `RadioBehaviour`.",
            ],
          },
          {
            commit: "c401a0d",
            family: "select",
            summary:
              "Add Select, a single choice that sits in a Field and shares its label, help, error and disabled states.",
            details: [
              "Its trigger is a text input with an ink down arrow, showing a `placeholder` until something is chosen and wrapping a long choice rather than cutting it. The list of `options` opens below it on Panel White with a 2px ink edge and no shadow; the highlighted option takes Stone Ground and the chosen one carries the ink check. Arrow keys, Home and End move through the options, typing a name's first letters moves to it, Enter chooses and returns focus to the trigger, and Escape closes without choosing. A disabled option can be reached but not chosen. With a `name` it sends the chosen value with its form. Each option is at least 48px tall, and a long option wraps. A host can hold the choice with `value` and clear it with `null`; with nothing chosen the form gets an empty value. The behaviour layer gains `SelectBehaviour` and the `SelectOption` type.",
            ],
          },
          {
            commit: "5cd43b3",
            family: "stepper",
            summary:
              'The stepper announces step changes to assistive technology through a polite status region, such as "Payment, step 3 of 4".',
            details: [
              "It says nothing when it first appears. `announcementName` sets the wording in another language or word order. The stepper must stay mounted across steps to announce them: a stepper rendered fresh on every step cannot tell that the step changed. `StepperClassNames` gains an `announcement` slot; the region is kept out of sight by the behaviour itself.",
            ],
          },
          {
            commit: "3aa8205",
            family: "stepper",
            summary: "Add `onGoBack` to Stepper.",
            details: [
              "When it is given, each done stop becomes a button named for where it goes (\"Go back to Cart\", translatable with `goBackName`), reached with Tab and pressed with Enter or Space, that calls `onGoBack` with that step's index. Current and ahead stops stay plain, and a completed stepper offers no way back. After going back, keyboard focus moves to the stepper's list rather than being dropped. Without `onGoBack` the stepper stays display only. `StepperClassNames` gains a `stopButton` slot.",
            ],
          },
          {
            commit: "817c8c1",
            family: "stepper",
            summary:
              "Add `reached` to Stepper: the furthest stop a person has arrived at.",
            details: [
              "After returning to an earlier step, every stop before the reached one stays done, even those ahead of the current stop, and with `onReturn` each can be returned to. The first stop not done is called next. The line stays travelled only up to the current stop.",
            ],
          },
          {
            commit: "887a54d",
            family: "stepper",
            summary:
              'A done stop\'s button is now named first with what it shows, then what pressing it does: "Cart, Done, return to this step", so people using speech input can say the words they see.',
            details: [
              "`onGoBack` and `goBackName` are renamed `onReturn` and `returnName(label, status)`, since a done stop may come to sit ahead of the current one.",
            ],
          },
          {
            commit: "5319386",
            family: "stepper",
            summary:
              "Add `Stepper`: one continuous line with a stop for each step, read by assistive technology as an ordered list with the current step marked.",
            details: [
              "Stops are done, in progress, next or later. When its own container is too narrow for the labels, the stepper keeps the stops, hides the labels from sight but not from assistive technology, and shows the current step with its position. Moving to the next step sends the line travelling and the next stop arriving; going back returns quicker; with reduced motion the stepper changes at once. Status names and the position line can be given in another language through `statusNames` and `positionName`.",
              "Stops are spaced by their labels. A label that does not fit on one line wraps onto a second; only a label longer than two lines is cut with an ellipsis, and its full text stays available to assistive technology and as a hover title.",
            ],
          },
          {
            commit: "00ec4aa",
            family: "switch",
            summary: "Add Switch, for a setting that takes effect at once.",
            details: [
              'It is the short line with two stops DESIGN.md describes: a 44px by 24px line with a 2px ink edge, Ahead Grey when off and ink when on, with its label to the left at weight 700 that also switches it and optional help beneath. Space or Enter switches it and calls `onCheckedChange` straight away; with a `name` it sends "on" with its form. Switching on, the thumb travels to the other stop with the travel timing and arrives with the overshoot; switching off, it returns quicker and settles without it. Hover lightens the thumb to Stone Ground and pressing darkens it; a switch that starts on, or switches under reduced motion, moves without motion. The behaviour layer gains `SwitchBehaviour`. GLOSSARY.md gains Thumb and widens Line to cover a switch.',
            ],
          },
          {
            commit: "259189a",
            family: "textarea",
            summary:
              "Add Textarea, a multi-line text input that sits in a Field and shares its label, help text, error and disabled states.",
            details: [
              'It starts at `rows` lines (3 by default), grows with its text up to `maxRows` (8 by default), then scrolls; it has no drag handle. An optional `characterLimit` shows a count such as "120 of 500" under it, part of its description, which turns red and bold past the limit. Within the last tenth of the limit, or past it, a polite announcement says how many characters are left or too many once typing pauses. `countName` and `remainingName` translate both. Nothing is announced until the person types, and resetting the form brings back the starting height and count. Textarea joins TextInput in the field family and shares its edge, focus, invalid and disabled styles. The behaviour layer gains `TextareaBehaviour`.',
            ],
          },
        ],
      },
      {
        heading: "Patch changes",
        notes: [
          {
            commit: "74bf1bf",
            family: "button",
            summary:
              "With reduced motion, a loading button's mark no longer stands still across the bottom of the button, where it read as an underlined label.",
            details: [
              "It spans the button and fades in and out over `--motion-loading-fade` (1600ms), animating only its opacity.",
            ],
          },
          {
            commit: "e58b057",
            family: "field",
            summary:
              "A `Field` no longer keeps an empty row for an error it does not have until its form is first submitted, so a form is only as tall as its content before anyone has made a mistake.",
            details: [
              "After the first submit every field keeps that row, so an error appearing or clearing does not move the fields below it. A field outside a form never keeps the row.",
            ],
          },
          {
            commit: "528360c",
            family: "field",
            summary:
              "After a failed submit, the field that takes focus is scrolled to the middle of the screen, so actions pinned to the bottom of the host's page can no longer hide it.",
            details: [
              "A host with pinned actions can also set `--field-clearance` to their height, which keeps a text input reached with Tab clear of them too. A field at the very end of a page cannot be centred; give the page bottom padding at least as tall as the pinned actions.",
            ],
          },
          {
            commit: "491cc69",
            family: "button",
            summary:
              "A hovered quiet button now takes the Stone Ground fill and keeps its ink edge and label, instead of filling with ink, so it never outweighs the primary action.",
            details: ["Pressed is still solid ink."],
          },
          {
            commit: "1c09370",
            family: "stepper",
            summary:
              "A done stop ahead of the current one, left there by `reached`, now shows its ink check on a white mark instead of a yellow one, so yellow on a stepper always means behind the person.",
            details: [
              '`Stop` gains `afterCurrent`. A done stop\'s label and status are separated by a space, so its visible text reads "Cart Done".',
            ],
          },
          {
            commit: "7cfcbb7",
            family: "stepper",
            summary:
              "Hovering a done stop that can be returned to no longer draws a white box behind it.",
            details: [
              "Its mark deepens to Yellow Deep and its label is underlined, the same tone shift the primary button uses on hover.",
            ],
          },
        ],
      },
    ],
  },
];
