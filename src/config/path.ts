import { APP_URL } from './constant';

export const userRedirects: { [key: string]: string } = {
  Admin: APP_URL.DASHBOARD,
  NA: APP_URL.DASHBOARD,
  USER: APP_URL.USER
};

export const roleRestrictions: any = {
  Admin: [

  ],
  NA: [

  ],
  USER: [
    APP_URL.DASHBOARD
  ]
};
