"use client";

import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "@/store/slices/menuSlice";
import { useRouter } from "next/navigation";
import { APP_URL } from "@/config/constant";
import { RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import { signOut } from "next-auth/react";

const Header = ({ setResponsiveSidebar }: any) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleMenuToggle = () => {
    dispatch(toggleMenu());
  };

  const handleUserAction = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "logout") {
      // Clear client storage
      try {
        localStorage.removeItem("token");
      } catch {}
      try {
        sessionStorage.removeItem("token");
      } catch {}

      // Clear auth cookie used by middleware
      try {
        document.cookie = "token=; max-age=0; path=/";
      } catch {}

      // Clear Redux auth state
      dispatch(logout());

      // Sign out NextAuth session (if logged in via Google)
      try {
        signOut({ redirect: false });
      } catch {}

      // Redirect to login
      router.replace(APP_URL.DEFAULT_APP_PATH);
    }
  };

  return (
    <header className="admin-header">
      <div className="admin-header_ls">
        <div
          className="text-center d-none d-lg-block"
          style={{ marginLeft: "50px" }}
        >
          <h5>CEMS: Central Equipment Management System</h5>
        </div>
        <button
          className="admin-sidebar_arrowIcon"
          style={{ right: "unset" }}
          onClick={handleMenuToggle}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.71069 18.2929C10.1012 18.6834 10.7344 18.6834 11.1249 18.2929L16.0123 13.4006C16.7927 12.6195 16.7924 11.3537 16.0117 10.5729L11.1213 5.68254C10.7308 5.29202 10.0976 5.29202 9.70708 5.68254C9.31655 6.07307 9.31655 6.70623 9.70708 7.09676L13.8927 11.2824C14.2833 11.6729 14.2833 12.3061 13.8927 12.6966L9.71069 16.8787C9.32016 17.2692 9.32016 17.9023 9.71069 18.2929Z"
              fill="#FFFFFF"
            />
          </svg>
        </button>
      </div>

      <div className="admin-header_rs">
        <div className="admin-header_rs--user ms-2 ms-lg-3">
          <Image
            width="30"
            height="30"
            alt="user icon"
            src="/images/svg/userIcon.svg"
            className="img-fluid u-image"
          />
          <select className="user-option" onChange={handleUserAction}>
            <option value="profile">{user?.name || "User"}</option>
            <option value="logout">Logout</option>
          </select>
        </div>
      </div>
    </header>
  );
};
export default Header;
