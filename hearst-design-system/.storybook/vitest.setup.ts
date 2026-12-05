import { beforeAll, vi } from "vitest";
import { setProjectAnnotations } from "@storybook/react";
import * as projectAnnotations from "./preview";
import fixtureManifest from "../tests/visual-fixtures/manifest.json";

// Keep Storybook interaction tests aligned with the frozen feed edition. The
// carousel's 72-hour freshness rule otherwise makes the fixture disappear as
// real time advances, even though the visual screenshot runner pins its clock.
vi.setSystemTime(new Date(fixtureManifest.clock));

const project = setProjectAnnotations([projectAnnotations]);

beforeAll(project.beforeAll);
