import type { IconDefinition } from "../types";
import { MEDIA_IMAGE_ICONS } from "./media-image";
import { MEDIA_VIDEO_ICONS } from "./media-video";
import { MEDIA_PLAYBACK_ICONS } from "./media-playback";
import { MEDIA_AUDIO_ICONS } from "./media-audio";
import { MEDIA_SOUND_ICONS } from "./media-sound";
import { MEDIA_SCREEN_ICONS } from "./media-screen";

export const MEDIA_ICONS: IconDefinition[] = [
  ...MEDIA_IMAGE_ICONS,
  ...MEDIA_VIDEO_ICONS,
  ...MEDIA_PLAYBACK_ICONS,
  ...MEDIA_AUDIO_ICONS,
  ...MEDIA_SOUND_ICONS,
  ...MEDIA_SCREEN_ICONS,
];
