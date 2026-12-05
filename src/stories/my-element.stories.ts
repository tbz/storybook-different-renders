import preview from "../../.storybook/preview";
import { fn } from "storybook/test";
import { html } from "lit";

import "../my-element";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = preview.meta({
  component: "my-element",
  args: { "click-event": fn() },
});

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default = meta.story({
  args: { count: 5 },
});

export const CustomRender = meta.story({
  render(args: any) {
    return html`<my-element count="${args.count}"></my-element>`;
  },
  args: { count: 10 },
});
