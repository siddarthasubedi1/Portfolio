import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import ScrollTop from "./ScrollTop";

const Layout = () => {
    return (
        <>
            <ScrollProgress />
            <Navbar />
            <div className="min-h-screen w-full overflow-x-clip">
                <Outlet />
            </div>
            <Footer />
            <ScrollTop />
        </>
    );
};

export default Layout;
