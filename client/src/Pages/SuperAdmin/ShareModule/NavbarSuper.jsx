import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { clearUserRole } from "../../../redux/userSlice";
import { setMobileMenuExpand } from "../../../redux/screenWidthSlice";

const NavbarSuper = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(clearUserRole());
    localStorage.removeItem('role');
    navigate("/super-admin/login");
  };
  const isMobile = useSelector((state) => state.screenWidth.isMobile);
  const isMenuExpand = useSelector((state) => state.screenWidth.isMenuExpand);

  const menuExpand = () => {
      dispatch(setMobileMenuExpand(!isMenuExpand));
  };

  return (
    <>
      <div className="top_ber">
        <div className="logo">
          <a href="./" className="logo-sm">
            <img src="/assets/images/logo.png" alt="" />
          </a>
        </div>
        {
          isMobile && <div className="dashboard-left-header">
          <div className="bars" onClick={menuExpand}>
            {isMenuExpand?<iconify-icon icon="prime:times"></iconify-icon>:<iconify-icon icon="prime:bars"></iconify-icon>}
            
          </div>
          <p className="mb-0 welcome-msg-top">Welcome To RMS</p>
        </div>
        }
        

        <div className="dashboard-right-header">
        {
          !isMobile &&
          <div className="search">
            
          </div>
        }

          <div className="notification">
            <iconify-icon icon="ci:notification"></iconify-icon>
          </div>
          <div className="user_con">
            <ul className="list-unstyled dropdown">
              <li>
                <a href="">
                  <img src="../../../assets/images/user1.png" alt="" />
                  <iconify-icon
                    icon="formkit:down"
                    className="down"
                    style={{ color: "white" }}
                  ></iconify-icon>
                </a>
                <ul className="list-unstyled sub_dropdown">
                  <li>
                    <Link to={'/super-admin/profile'}>
                      <iconify-icon icon="iconamoon:profile-thin"></iconify-icon>
                      Profile
                    </Link>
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
