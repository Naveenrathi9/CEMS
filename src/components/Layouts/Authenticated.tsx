import { APP_URL } from "@/config/constant";
import Header from "./Header";
import Sidebar from "./Sidebar";
// import Footer from './Footer';
import { Tooltip } from "react-tooltip";
import Footer from "./Footer";
import { APPIMAGES } from "@/config/config";

const Authenticated = ({
  children,
  sidebarState,
  responsiveSidebar,
  setResponsiveSidebar,
}: // Footer,
any) => {
  const menu = [
    {
      id: 0,
      label: "Dashboard",
      icon: APPIMAGES.DASHBORD_ICON,
      link: APP_URL.DASHBOARD,
      children: [],
    },
    {
      id: "2",
      label: "My Requests View",
      icon: APPIMAGES.FILE_ICON,
      link: APP_URL.MYREQUEST,
      children: [],
    },
    {
      id: "3",
      label: "Contractor Requests",
      icon: APPIMAGES.QUOTE_ICON,
      link: APP_URL.CONTRACTOR_REQUEST,
      children: [],
    },

    {
      id: "4",
      label: "Logsheet Details",
      icon: APPIMAGES.LOGSHEET_ICON,
      link: APP_URL.LOGSHEET_DETAILS,
      children: [],
    },
  ];
  return (
    <>
      <Sidebar
        responsiveSidebar={responsiveSidebar}
        setResponsiveSidebar={setResponsiveSidebar}
        sidebarState={sidebarState}
        menu={menu}
      />
      <div className="admin-mainContainer_panel">
        <Header setResponsiveSidebar={setResponsiveSidebar} />
        <div className="admin-mainContainer_container">{children}</div>
        <Tooltip id="genericTooltip" place="top" />
        <Footer />
      </div>
    </>
  );
};

export default Authenticated;
