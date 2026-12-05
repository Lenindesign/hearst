export const STORYBOOK_OVERVIEW_PATH =
  "/docs/hearst-plus-start-overview--docs";

export const LOCAL_STORYBOOK_URL =
  `http://localhost:6006/?path=${STORYBOOK_OVERVIEW_PATH}`;

export const PROD_STORYBOOK_URL =
  `https://hearst-design-system.netlify.app/storybook/?path=${STORYBOOK_OVERVIEW_PATH}`;

export function getStorybookHref({
  hostname,
  port,
  override,
}: {
  hostname?: string;
  port?: string;
  override?: string;
} = {}): string {
  if (override) return override;
  if (
    port === "6006"
    || hostname === "localhost"
    || hostname === "127.0.0.1"
  ) {
    return LOCAL_STORYBOOK_URL;
  }
  return PROD_STORYBOOK_URL;
}
