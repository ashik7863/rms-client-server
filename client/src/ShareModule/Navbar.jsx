import React from "react";
import { useNavigate } from "react-router-dom";

const NavbarSuper = () => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("owner");
  const handleLogout = () => {
    if (isAuthenticated == "Super Admin") {
      localStorage.removeItem("owner");
    } else {
      localStorage.removeItem("owner");
      localStorage.removeItem("rst_id");
      localStorage.removeItem("restaurant_name");
    }
    //navigate("/login");
  };

  return (
    <>
      <div className="top_ber">
        <div className="logo">
          <a href="./" className="logo-sm">
            <img src="assets/images/logo.png" alt="" />
          </a>
        </div>
        <div className="dashboard-left-header">
          <div className="bars">
            <iconify-icon icon="prime:bars"></iconify-icon>
          </div>
          <p className="mb-0">Welcome To RMS</p>
        </div>
        <div className="dashboard-right-header">
          <div className="search">
            
          </div>
          <div className="notification">
            <iconify-icon icon="ci:notification"></iconify-icon>
          </div>
          <div className="user_con">
            <ul className="list-unstyled dropdown">
              <li>
                <a href="">
                  <img src="assets/images/user.jpg" alt="" />
                  <iconify-icon
                    icon="formkit:down"
                    className="down"
                    style={{ color: "white" }}
                  ></iconify-icon>
                </a>
                <ul className="list-unstyled sub_dropdown">
                  <li>
                    <a href="">
                      <iconify-icon icon="iconamoon:profile-thin"></iconify-icon>
                      Profile
                    </a>
                  </li>
                  <li>
                    <a href="" onClick={handleLogout}>
                      <iconify-icon icon="solar:logout-outline"></iconify-icon>
                      Log Out
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarSuper;
