import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";
import styles from "./Sidebar.module.css";
import Logo from "./Logo";
function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet />
      <footer className={styles.footer}>
        &copy;Copyright {new Date().getFullYear()} by WorldWise Inc.
      </footer>
    </div>
  );
}

export default Sidebar;
