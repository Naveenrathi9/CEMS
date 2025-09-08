import { APP_URL } from './constant';

export const userRedirects: { [key: string]: string } = {
  Admin: APP_URL.DASHBOARD,
  HOD: APP_URL.HOD_DASHBOARD,
  CMD: APP_URL.CMD_DASHBOARD,
  USER: APP_URL.USER,
  NA: APP_URL.DASHBOARD,
};

export const roleRestrictions: any = {
  Admin: [],
  HOD: [],
  CMD: [],
  USER: [APP_URL.DASHBOARD, APP_URL.HOD_DASHBOARD, APP_URL.CMD_DASHBOARD],
  NA: [],
};
