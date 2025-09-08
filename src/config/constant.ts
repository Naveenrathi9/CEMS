export const CONSTANTS = {
  REQUEST_FORMAT: "application/json",
  RESPONSE_FORMAT: "application/json",
  MULTI_FORM: "multipart/form-data",
  REQUEST_POST: "POST",
  REQUEST_GET: "GET",
  LANGUAGE_ENGLISH: "en",
  SECRET_KEY: "37ZA3D89B64C115122DF9178C8R99c1x",
  IV: "213A26DBB4A358C5",
  SIGNATURE_KEY: "QD32VdbRuMa0iI0q9q7cH6FIHGcNWGdEZOLyK669",
  CIPHER_KEY: "aes-256-cbc",
  HASHING_ALGORITHM: "sha256",
  WEBSITE_NAME: "NILP",
  X_AUTHORIZATION_TOKEN: `${process.env.NEXT_PUBLIC_X_AUTH_TOKEN}`,
  STATUS_SUCCESS: "success",
  STATUS_FAILED: "failed",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
};

export const APP_URL = {
  DEFAULT_APP_PATH: "/",
  DASHBOARD: "/dashboard",
  USER: "/dashboard", // Default user dashboard
  HOD_DASHBOARD: "/dashboard/hod-dashboard",
  CMD_DASHBOARD: "/dashboard/cmd-dashboard",
  CRANE: "/request-form/crawler-crane",
  MOUNTEDCRANE: "/request-form/tyre-mounted-crane",
  PICKCARRY: "/request-form/pick-carry",
  MANLIFT: "/request-form/manlift",
  JCB: "/request-form/civil-construction-equipment",
  MYREQUEST: "/my-requests",
  CONTRACTOR_REQUEST: "/contractor-requests",
  LOGSHEET_DETAILS: "/logsheet-details",
};

export const USER_ROLES = {
  ROLE_ADMIN: "Admin",
};
