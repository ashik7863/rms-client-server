import React, { useState, useEffect } from "react";
import { AddOrderAdmin } from "../../../Services/Order";
import { FetchMenuItem,FetchItemByMenu } from "../../../Services/MenuItem";
import { FetchMenu } from "../../../Services/Menu";
import { toast } from "react-toastify";

const OrderModal = ({ isVisible, onClose,fetchOrder }) => {
  const [customer, setCustomer] = useState({
    name:'',
    mobile:''
  });
  const [menuList, setMenuList] = useState([]);
  const [itemList, setItemList] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedMenuId, setSelectedMenuId] = useState(null);
  const [loading, setLoading] = useState(false);
  const rst_id = localStorage.getItem("rst_id");

  // Fetch Menu List
  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const { data } = await FetchMenu(rst_id);
        setMenuList(data);
      } catch (err) {
        console.error("Failed to fetch menus", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [rst_id]);

  // Fetch Items for Selected Menu
  const fetchItems = async (menuId) => {
    setLoading(true);
    try {
      const { data } = await FetchItemByMenu(menuId);
      setItemList(data);
    } catch (err) {
      console.error("Failed to fetch items", err);
    } finally {
      setLoading(false);
    }
  };

  const addItemToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...item, quantity: cartItem.quantity + 1 } // Update with the entire item
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]); // Add the item with initial quantity
    }
  };
  

  const updateCartQuantity = (id, quantity) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: parseInt(quantity) } : item
      )
    );
  };

  const removeItemFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const calculateTotal = () =>
    cart.reduce((total, item) => total + item.quantity * item.price, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        name:customer.name,
        mobile:customer.mobile,
        cart_items: cart,
        amount: calculateTotal(),
        rst_id:rst_id,
        tbl_id:''
      };
      console.log(cart);
      const res = await AddOrderAdmin(orderData);
      if (res.status === 500) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);
        fetchOrder(rst_id);
        onClose();
      }
    } catch (err) {
      toast.error("Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`modal fade order-modal ${isVisible ? "show" : ""}`}
      tabIndex="-1"
      aria-hidden="true"
      style={{ display: isVisible ? "block" : "none" }}
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add New Order</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="order-cart-summary mb-4">
            <div className="row">
              <div className="col-lg-6 mb-2">
                <label htmlFor="" className="mb-1">Customer Name</label>
                <input name="name"
                    value={customer.name}
                    onChange={handleInputChange} type="text" className="form-control"/>
              </div>
              <div className="col-lg-6 mb-2">
              <label htmlFor="" className="mb-1">Mobile</label>
              <input name="mobile"
                    value={customer.mobile}
                    onChange={handleInputChange} type="text" className="form-control"/>
              </div>
            </div>
            </div>
            <div className="order-cart-summary mb-4">
              <h5>Cart Summary</h5>
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Amount</th>
                    <th style={{maxWidth:'30px',textAlign:'center'}}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No items in the cart.
                      </td>
                    </tr>
                  ) : (
                    cart.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>₹ {item.price}</td>
                        <td>
                          <input
                            type="number"
                            className="form-control form-control-sm"
                            value={item.quantity}
                            min="1"
                            onChange={(e) =>
                              updateCartQuantity(item.id, e.target.value)
                            }
                          />
                        </td>
                        <td>₹ {item.price * item.quantity}</td>
                        <td style={{maxWidth:'40px',textAlign:'center'}}>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => removeItemFromCart(item.id)}
                            style={{maxWidth:'30px'}}
                          >
                            <i class="fa fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <div className="text-end">
                <strong>Total: ₹ {calculateTotal()}</strong>
              </div>
            </div>

            {selectedMenuId ? (
              <div>
                <button
                  className="btn btn-secondary mb-3"
                  onClick={() => setSelectedMenuId(null)}
                >
                  Back to Menu
                </button>
                <div className="row">
                  {itemList?.map((item) => (
                    <div className="col-sm-6 col-md-4 col-lg-3 mb-3" key={item.id} onClick={() => addItemToCart(item)} style={{cursor:'pointer'}}>
                      <div className="card">
                        <div className="card-body text-center flex-column">
                          <h5>{item.name}</h5>
                          <p>Price: ₹ {item.price}</p>
                          
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="row">
                {menuList.map((menu) => (
                  <div className="col-md-4 mb-3" key={menu.id} style={{cursor:'pointer'}}>
                    <div
                      className="card menu-card"
                      onClick={() => {
                        setSelectedMenuId(menu.menu_id);
                        fetchItems(menu.menu_id);
                      }}
                    >
                      <div className="card-body text-center">
                        <h5>{menu.menu_name}</h5>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={cart.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
