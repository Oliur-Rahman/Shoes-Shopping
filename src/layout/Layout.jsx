import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <div className="flx flex-col">
      <Navbar />

      <div className=" bg-gray-100">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
