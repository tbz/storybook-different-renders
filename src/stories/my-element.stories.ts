import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { fn } from "storybook/test";
import { html } from "lit";

import "../my-element";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta = {
  component: "my-element",
  args: { "click-event": fn() },
} satisfies Meta;

export default meta;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default = {
  args: { count: 5 },
};

export const CustomRender = {
  render() {
    return html`<my-element></my-element>`;
  },
};
