export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

/**
 * JWT Authentication
 * No OAuth - using simple email/password JWT authentication
 */
export const getLoginUrl = () => {
  // Return a local login path instead of OAuth portal
  return "/auth";
};

export const getApiUrl = () => {
  return import.meta.env.VITE_API_URL || window.location.origin;
};
