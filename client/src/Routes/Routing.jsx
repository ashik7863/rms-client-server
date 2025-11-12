import React from "react";
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

// Import your components/pages
import HomePage from "../Pages/HomePage";
import Login from "../Pages/Login/Login";
import ErrorPage from "../Pages/ErrorPage";
import Restaurants from "../Pages/SuperAdmin/Restaurant/Restaurants";
import Menu from "../Pages/Admin/Menu/Menu";
import MenuItem from "../Pages/Admin/MenuItem/MenuItem";
import Staff from "../Pages/Admin/Staff/Staff";
import Table from "../Pages/Admin/Table/Table";
import Customer from "../Pages/Admin/Customer/Customer";
import OrderList from "../Pages/Admin/Order/OrderList";
import AdminDashboard from "../Pages/Admin/Dashboard/AdminDashboard";
import ForgotPassword from "../Pages/Login/ForgotPassword";
import OtpVerify from "../Pages/Login/OtpVerify";
import ResetPassword from "../Pages/Login/ResetPassword";
import UserHome from "../Pages/Customer/UserHome";
import UserLogin from "../Pages/Customer/UserLogin";
import MyProfileAdmin from "../Pages/Admin/Profile/MyProfileAdmin";
import MyProfileStaff from "../Pages/StaffPanel/MyProfileStaff";


// Staff Table Route
import TableList from "../Pages/StaffPanel/TableList";
import DashboardSuper from "../Pages/SuperAdmin/Dashboard/DashboardSuper";
import SuperAdminLogin from "../Pages/SuperAdmin/Login/SuperAdminLogin";
import AdminLogin from "../Pages/Admin/Login/AdminLogin";
import StaffDashboard from "../Pages/StaffPanel/StaffDashboard";
import StaffLogin from "../Pages/StaffPanel/StaffLogin";
import OrderHistory from "../Pages/Customer/OrderHistory";
import Reports from "../Pages/SuperAdmin/Reports/Reports";
import PurchasePlan from "../Pages/Admin/PurchasePlan/PurchasePlan";
import ThankYou from "../Pages/Customer/ThankYou";
import Plan from "../Pages/SuperAdmin/Plan/Plan";
import ProfileSuperAdmin from "../Pages/SuperAdmin/MyProfile/ProfileSuperAdmin";
import OrderDetails from "../Pages/Admin/Order/OrderDetails";
import StaffForgPass from "../Pages/StaffPanel/ForgotPassword/StaffForgPass";
import StaffOtpVerify from "../Pages/StaffPanel/ForgotPassword/StaffOtpVerify";
import StaffResetPassword from "../Pages/StaffPanel/ForgotPassword/StaffResetPassword";
import ResetLogin from "../Pages/ResetLogin";
import StockManagement from "../Pages/Admin/StockManagement/StockManagement";
import StockHistory from "../Pages/Admin/StockHistory/StockHistory";

// Super Admin Routes
const superAdminRoutes = [
  { path: "/super-admin/restaurants", element: <Restaurants />, protected: true },
  { path: "/super-admin", element: <DashboardSuper />, protected: false },
  { path: "/super-admin/reports", element: <Reports />, protected: false },
  { path: "/super-admin/plan", element: <Plan />, protected: false },
  { path: "/super-admin/profile", element: <ProfileSuperAdmin />, protected: false },
];

// Admin Routes
const adminRoutes = [
  { path: "/admin", element: <AdminDashboard />, protected: true },
  { path: "/admin/purchase-plan", element: <PurchasePlan />, protected: true },
  { path: "/admin/menu", element: <Menu />, protected: true },
  { path: "/admin/menu-item", element: <MenuItem />, protected: true },
  { path: "/admin/staff", element: <Staff />, protected: true },
  { path: "/admin/stock-mgmt", element: <StockManagement />, protected: true },
  { path: "/admin/stock-history/:id", element: <StockHistory />, protected: true },
  { path: "/admin/table", element: <Table />, protected: true },
  { path: "/admin/order-list", element: <OrderList />, protected: true },
  { path: "/admin/customer-list", element: <Customer />, protected: true },
  { path: "/admin/profile", element: <MyProfileAdmin />, protected: true },
  { path: "/admin/order-details/:id", element: <OrderDetails />, protected: true }
];

// Staff Routes
const staffRoutes = [
  { path: "/staff", element: <StaffDashboard />, protected: true },
  { path: "/staff/table", element: <TableList />, protected: true },
  { path: "/staff/profile", element: <MyProfileStaff />, protected: false }
];

// Customer Routes
const customerRoutes = [
  { path: "/user", element: <UserHome />, protected: false },
  { path: "/user/order-history", element: <OrderHistory />, protected: false },
  
];

// Common Routes (like Login, Forgot Password, etc.)
const commonRoutes = [
  { path: "/", element: <HomePage />, protected: false },
  { path: "/staff/login", element: <StaffLogin />, protected: false },
  { path: "/admin/login", element: <AdminLogin />, protected: false },
  { path: "/admin/forgot-password", element: <ForgotPassword />, protected: false },
  { path: "/otp-verify/:id", element: <OtpVerify />, protected: false },
  { path: "/reset-password/:id", element: <ResetPassword />, protected: false },
  { path: "/super-admin/login", element: <SuperAdminLogin />, protected: false },
  { path: "/user/login/:rst_id/:tbl_id", element: <UserLogin />, protected: false },
  { path: "/user/thank-you", element: <ThankYou />, protected: false },
  { path: "/website/*", element: "<div>Static Content</div>", protected: false },  
  { path: "/staff/forgot-password", element: <StaffForgPass />, protected: false },
  { path: "/otp-verify-staff/:id", element: <StaffOtpVerify />, protected: false },
  { path: "/staff-reset-password/:id", element: <StaffResetPassword />, protected: false },
  { path: "/reset-login/:id", element: <ResetLogin />, protected: false },
  { path: "/*", element: <ErrorPage/>, protected: false },
];

const Routing = () => {
  const userRole = useSelector((state) => state.user.role);

  // Determine the routes to render based on the user's role
  const roleBasedRoutes = {
    'Super Admin': superAdminRoutes,
    'Admin': adminRoutes,
    'Staff': staffRoutes,
    'Customer': customerRoutes,
  };

  const routesToRender = [
    ...commonRoutes,
    ...(roleBasedRoutes[userRole] || []),
  ];

  return (
    <Routes>
      {routesToRender.map((route, index) => (
        <Route key={index} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};

export default Routing;
