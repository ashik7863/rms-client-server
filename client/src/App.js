import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setUserRole } from "./redux/userSlice";
import Routing from "./Routes/Routing";
import ScreenResizeListener from "./ScreenResizeListener";

// Import shared modules for each role
import NavbarSuper from "./Pages/SuperAdmin/ShareModule/NavbarSuper";
import SidebarSuper from "./Pages/SuperAdmin/ShareModule/SidebarSuper";
import NavbarAdmin from "./Pages/Admin/ShareModule/NavbarAdmin";
import SidebarAdmin from "./Pages/Admin/ShareModule/SidebarAdmin";
import SidebarStaff from "./Pages/StaffPanel/SidebarStaff";
import Footer from "./ShareModule/Footer";
import Loader from "./ShareModule/Loader";
import StaffNavbar from "./Pages/StaffPanel/StaffNavbar";

const Layout = () => {
  const userRole = useSelector((state) => state.user.role);
  const location = useLocation();

  const noLayoutRoutes = [
    "*",
    "/user/thank-you",
    "/",
    "/admin/login",
    "/admin/purchase-plan",
    "/super-admin/login",
    "/register",
    "/user-menu",
    "/user-login",
  ];
  const noDivRoutes = [
    "*",
    "/user/thank-you",
    "/",
    "/admin/login",
    "/admin/forgot-password",
    "/super-admin/login",
    "/staff/login",
    "/user/order-history",
    "/user",
    "/admin/purchase-plan",
  ];

  console.log(location.pathname);

  const navigate = useNavigate();
  useEffect(() => {
    let rst_id = localStorage.getItem("rst_id");
    let role = localStorage.getItem("role");
    if (
      !rst_id &&
      (location.pathname == "/admin" ||
        location.pathname == "/admin/menu" ||
        location.pathname == "/admin/menu-item" ||
        location.pathname == "/admin/staff" ||
        location.pathname == "/admin/table" ||
        location.pathname == "/admin/order-list" ||
        location.pathname == "/admin/customer-list"
    )) {
      navigate("/admin/login");
    }else if(role!="Super Admin" &&
      (location.pathname == "/super-admin" ||
        location.pathname == "/super-admin/restaurants" ||
        location.pathname == "/super-admin/reports" ||
        location.pathname == "/super-admin/plan" ||
        location.pathname == "/super-admin/profile"
    )){
      navigate("/super-admin/login");
    }
  }, []);

  const shouldRenderLayout = !noLayoutRoutes.includes(location.pathname);
  const shouldRenderDiv =
    noDivRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/user/login") ||
    location.pathname.startsWith("/admin/forgot-password") ||
    location.pathname.startsWith("/otp-verify") ||
    location.pathname.startsWith("/reset-password") ||
    location.pathname.startsWith("/reset-login") ||
    location.pathname.startsWith("/error");

  // Component mappings for Navbar and Sidebar based on userRole
  const layoutComponents = {
    "Super Admin": { Navbar: NavbarSuper, Sidebar: SidebarSuper },
    Admin: { Navbar: NavbarAdmin, Sidebar: SidebarAdmin },
    Staff: { Navbar: StaffNavbar, Sidebar: SidebarStaff },
  };

  const { Navbar, Sidebar } = layoutComponents[userRole] || {};
  const isMobile = useSelector((state) => state.screenWidth.isMobile);

  return (
    <>
      {shouldRenderLayout && Navbar && <Navbar />}
      {shouldRenderLayout && Sidebar && <Sidebar />}

      {shouldRenderDiv == false ? (
        <div
          className={
            isMobile
              ? "dashboard-right mobile-dashboard-right"
              : "dashboard-right"
          }
        >
          <Routing />
        </div>
      ) : (
        <Routing />
      )}

      {shouldRenderLayout && <Footer />}
    </>
  );
};

function App() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    const rst_id = localStorage.getItem("rst_id");
    if (storedRole) {
      dispatch(setUserRole({ role: storedRole, rst_id: rst_id }));
    }
    setLoading(false);
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <ToastContainer />
      <ScreenResizeListener />
      <Layout />
    </BrowserRouter>
  );
}

export default App;
