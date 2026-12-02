import type { IconDefinition } from "../types";
import { COMMUNICATION_CHAT_ICONS } from "./communication-chat";
import { COMMUNICATION_PHONE_ICONS } from "./communication-phone";

export const COMMUNICATION_ICONS: IconDefinition[] = [
  ...COMMUNICATION_CHAT_ICONS,
  ...COMMUNICATION_PHONE_ICONS,
];
