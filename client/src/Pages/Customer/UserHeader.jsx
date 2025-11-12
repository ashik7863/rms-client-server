import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setUserRole } from "../../redux/userSlice";
import { imgPath } from "../../Services/ImgPath";
import { FetchRestaurantById } from "../../Services/Restaurant";

const UserHeader = ({ toggleCart }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const rst_id = localStorage.getItem("rst_id");
  const [restaurant, setRestaurant] = useState();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalQty = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    dispatch(setUserRole({ role: "" }));
    localStorage.removeItem("role");
    localStorage.removeItem("mobile");
    localStorage.removeItem("user");
    localStorage.removeItem("rst_id");
    localStorage.removeItem("tbl_id");
    navigate("/user/thank-you");
  };

  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setRestaurant(data[0]);
      console.log(data[0], "Test");
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };
  useEffect(() => {
    fetchRestaurantDetails(rst_id);
  }, []);

  return (
    <>
      <header className="header_main custom-sticky">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="logo_sec">
                <Link to="/user" className="user-panel-logo">
                  <img
                    src={
                      restaurant?.logo != null
                        ? `${imgPath}${restaurant?.logo}`
                        : "../assets/images/logo.png"
                    }
                    alt=""
                  />
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="header_cart">
                <button className="cart_btn" onClick={toggleCart}>
                  <i className="fa fa-shopping-cart" />
                  <span className="cart-text">
                    Cart<span className="cartcount">{totalQty}</span>
                  </span>
                </button>

                <Link to="/user/order-history" className="cart_btn ms-2">
                  <i className="fa fa-history" />
                  <span className="cart-text">Orders</span>
                </Link>

                <button className="cart_btn ms-2" onClick={handleLogout}>
                  <i className="fa fa-sign-out" />
                  <span className="cart-text">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default UserHeader;
