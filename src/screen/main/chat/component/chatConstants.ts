import { StreamChat } from "stream-chat";

// Stream Chat Client Instance
export const client = StreamChat.getInstance("cqp23z2u2u68");

// Error Messages
export const ERROR_MESSAGES = {
  VIDEO_INITIALIZING:
    "Video features are still initializing. Please wait a moment.",
  VIDEO_NOT_READY:
    "Video features are not ready yet. Please try again in a moment.",
  NETWORK_ERROR: "Network connection issue. Please check your internet.",
  GENERIC_CALL_ERROR: "Failed to start call. Please try again.",
  VIDEO_INIT_MISSING_DATA:
    "Cannot initialize video client: missing userId or token",
} as const;

// Animation Durations
export const ANIMATION_DURATIONS = {
  KEYBOARD_IOS: 250,
  KEYBOARD_ANDROID: 200,
} as const;

// Connection States
export const CONNECTION_STATES = {
  IDLE: "idle",
  CONNECTING: "connecting",
  CONNECTED: "connected",
  ERROR: "error",
} as const;

// Banner Types
export const BANNER_TYPES = {
  OFFLINE: "offline",
  CONNECTING: "connecting",
  RECONNECTING: "reconnecting",
} as const;
