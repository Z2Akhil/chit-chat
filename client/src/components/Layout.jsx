import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import BottomNav from "./BottomNav";

const Layout = ({ children, showSidebar = false }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1 h-screen overflow-hidden">
        {showSidebar && <Sidebar />}

        <div className="flex-1 flex flex-col h-full w-full">
          <Navbar />

          <main className="flex-1 overflow-y-auto w-full pb-16 lg:pb-0">
            {children}
          </main>

          <BottomNav />
        </div>
      </div>
    </div>
  );
};
export default Layout;