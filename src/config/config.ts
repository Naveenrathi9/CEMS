export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const APPIMAGES = {
  DASHBORD_ICON: `/images/svg/dashboard.svg`,
  FILE_ICON: `/images/svg/file.svg`,
  QUOTE_ICON: `/images/svg/quote-request.svg`,
  LOGSHEET_ICON: `/images/svg/logsheet.svg`,

  SAFETY_INT_ICON: `/images/svg/saftey-intercation.svg`,
  SAFETY_OBS_ICON: `/images/svg/safety-observation.svg`,
  LINE_ICON: `/images/svg/line-walk.svg`,
  INCIDENT_ICON: `/images/svg/incident-management.svg`,
  CONTRACTOR_ICON: `/images/svg/contractor-field.svg`,
  BHIM_ICON: `/images/svg/bhim.svg`,
  PORTFOLIO_ICON: `/images/svg/my-portfolio.svg`,
};

export const userRolesInfo = [
  {
    id: "2afc9acd-e474-4a9f-9670-8db9b6016a66",
    name: "National Admin",
    role_code: "NA",
    max_user_allow: 1,
  },
  {
    id: "eb8aa96b-240d-44bb-a8fe-69422413b396",
    name: "National Subdivision",
    role_code: "N_SUBDIV",
    max_user_allow: 1,
  },
  {
    id: "33e7827d-4392-4097-ac63-f84cc93e3151",
    name: "State/UT(s) Admin",
    role_code: "SA",
    max_user_allow: 1,
  },
];

export const roleMapping: any = {
  NA: "National Admin",
  N_SUBDIV: "National Subdivision",
  SA: "State/UT(s) Admin",
};
