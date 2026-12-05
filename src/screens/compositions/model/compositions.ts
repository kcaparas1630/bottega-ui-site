export const compositionsSource =
  "https://github.com/kcaparas1630/bottega-ui-site/blob/main/src/screens/compositions/ui";

export const compositions = [
  {
    id: "checkout",
    name: "checkout",
    heading: "A checkout",
    caption: "Checkout, with bottega-ui",
    file: "checkout.tsx",
    reserve: "min-h-[28rem]",
    body: "Three steps on one Stepper. The cart is a List with a quiet Remove on each row. Delivery takes Fields, a Select for the city, a RadioGroup for the speed and a CheckboxGroup for gift options, with a running total beside them. Continue checks every field, marks the ones to fix and moves focus to the first, then shows the loading state before it moves on. Done steps can be returned to from the Stepper.",
    uses: "Stepper, List, ListRow, Button, Field, TextInput, Select, RadioGroup, Radio, CheckboxGroup, Checkbox",
  },
  {
    id: "settings",
    name: "settings",
    heading: "A settings form",
    caption: "Shop settings, with bottega-ui",
    file: "settings-form.tsx",
    reserve: "min-h-[40rem]",
    body: "Switches for notifications, which take effect at once, so they sit outside the form. The shop details save with one primary Button, and the description is a Textarea with a 160-character limit. Deleting the shop is a destructive Button that asks for a ticked Checkbox first.",
    uses: "Switch, Field, TextInput, Select, Textarea, Button, Checkbox",
  },
] as const;

export type Composition = (typeof compositions)[number];
