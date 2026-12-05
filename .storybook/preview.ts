import { definePreview } from "@storybook/web-components-vite";
import addonDocs from "@storybook/addon-docs";

export default definePreview({
  addons: [addonDocs()],
  tags: ["autodocs"],
});
