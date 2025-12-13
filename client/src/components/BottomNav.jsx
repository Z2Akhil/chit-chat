import { HomeIcon, UsersIcon, BellIcon, UserIcon } from "lucide-react";
import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";

const BottomNav = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;

  if (!authUser) return null;

  return (
    <div className="btm-nav lg:hidden border-t border-base-300 bg-base-100 z-50">
      <Link
        to="/"
        className={`${currentPath === "/" ? "active text-primary" : ""}`}
      >
        <HomeIcon className="size-6" />
      </Link>
      
      <Link
        to="/friends"
        className={`${currentPath === "/friends" ? "active text-primary" : ""}`}
      >
        <UsersIcon className="size-6" />
      </Link>

      <Link
        to="/notifications"
        className={`${
          currentPath === "/notifications" ? "active text-primary" : ""
        }`}
      >
        <BellIcon className="size-6" />
      </Link>
      
      {/* We can use the profile modal trigger or a link to a profile page if one existed. 
          For now, let's keep it consistent with the sidebar which doesn't have a direct "Profile" link 
          but shows the user info at bottom. 
          The Navbar has the profile click. 
          Let's add a Profile link if we can, or maybe a Settings link? 
          The Sidebar has: Home, Friends, Notifications.
          Let's stick to those 3 first, maybe add a 4th for consistency if needed?
          Actually, let's just use the 3 main ones for now.
      */}
     </div>
  );
};
export default BottomNav;
