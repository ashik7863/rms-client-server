import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUserRole } from "../../redux/userSlice";
import { setMobileMenuExpand } from "../../redux/screenWidthSlice";
import { imgPath } from "../../Services/ImgPath";
import { FetchRestaurantById } from "../../Services/Restaurant";

const StaffNavbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    dispatch(clearUserRole());
    localStorage.removeItem("role");
    localStorage.removeItem("rst_id");
    localStorage.removeItem("emp_id");
    localStorage.removeItem("emp_rst_id");
    navigate("/staff/login");
  };

  const isMobile = useSelector((state) => state.screenWidth.isMobile);
  const isMenuExpand = useSelector((state) => state.screenWidth.isMenuExpand);

  const menuExpand = () => {
    dispatch(setMobileMenuExpand(!isMenuExpand));
  };

  const [restaurant, setRestaurant] = useState();
  const rst_id = localStorage.getItem("rst_id");
  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setRestaurant(data[0]);
      console.log(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };
  useEffect(() => {
    if (role == "Staff") {
      let emp_rst_id = localStorage.getItem("emp_rst_id");
      console.log(emp_rst_id);
      fetchRestaurantDetails(emp_rst_id);
    } else {
      fetchRestaurantDetails(rst_id);
    }
  }, []);
  return (
    <>
      <div className="top_ber">
        <div className="logo">
          <a href="./" className="logo-sm">
            <img
              src={
                restaurant?.logo != null
                  ? `${imgPath}${restaurant?.logo}`
                  : "../assets/images/logo.png"
              }
              alt=""
            />
          </a>
        </div>

        {isMobile && (
          <div className="dashboard-left-header">
            <div className="bars" onClick={menuExpand}>
              {isMenuExpand ? (
                <iconify-icon icon="prime:times"></iconify-icon>
              ) : (
                <iconify-icon icon="prime:bars"></iconify-icon>
              )}
            </div>
            <p className="mb-0 welcome-msg-top">Welcome To RMS</p>
          </div>
        )}

        <div className="dashboard-right-header">
          {!isMobile && <div className="search"></div>}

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
                    <Link to="/staff/profile">
                      <iconify-icon icon="iconamoon:profile-thin"></iconify-icon>
                      Profile
                    </Link>
                  </li>

                  <li>
                    <Link to={"javascript:void(0)"} onClick={handleLogout}>
                      <iconify-icon icon="solar:logout-outline"></iconify-icon>
                      Log Out
                    </Link>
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

export default StaffNavbar;
