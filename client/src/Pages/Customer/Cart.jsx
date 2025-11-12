import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { increaseQuantity, decreaseQuantity, removeFromCart,removeAllFromCart } from '../../redux/cartSlice';
import { imgPath,orderApiPath } from '../../Services/ImgPath';

const Cart = ({ cartActive, toggleCart }) => {
  const navigate=useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleIncrease = (id) => {
    const item = cartItems.find(item => item.id === id);
    if(item.stock_qty==item.quantity){
      toast.error('Insufficient Stock...!!');
    }else{
      dispatch(increaseQuantity(id));
    }
    
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // Function to handle Razorpay Payment
  const handleCheckout = async () => {

    try {

      if(cartItems?.length>0){
        let name=localStorage.getItem('user');
        name=atob(name);
        let mobile=localStorage.getItem('mobile');
        mobile=atob(mobile);
        let nop=localStorage.getItem('nop');
        nop=atob(nop);

        let rst_id=localStorage.getItem('rst_id');
        let tbl_id=localStorage.getItem('tbl_id');
        let order_id=localStorage.getItem('order_id');

        const orderUrl = `${orderApiPath}/create-order`;
        const orderResponse = await axios.post(orderUrl, {
          amount: totalPrice,
          name:name,
          mobile:mobile,
          cart_items:cartItems,
          rst_id:rst_id,
          tbl_id:tbl_id,
          nop:nop,
          order_id:order_id?order_id:'',
        });

        const { orderId } = orderResponse.data;
        if(orderId){
          localStorage.setItem('order_id',orderId)
          toast.success('successful! Your order has been placed.');
          dispatch(removeAllFromCart());
          setTimeout(()=>{
            navigate('/user/order-history');
          },1500)
        }else{
          toast.error('Error during place order...!!');
        }

        
    }else{
      toast.error('Cart is empty....!!');
    }
    } catch (error) {
      console.error('Error during payment initiation', error);
    }
  };

  return (
    <div className={`cart ${cartActive ? 'active' : ''}`}>
      <div className="cart-header">
        <span>My Cart</span>
        <span className="close-cart" onClick={toggleCart}>&times;</span>
      </div>
      <div className="cart-body">
        {cartItems?.map(item => (
          <div key={item.id} className="cart-item">
            <img src={`${imgPath}${item.image}`} alt="Product" />
            <div className="cart-item-details">
              <p>{item.name}</p>
              <p className="cart-item-price">₹{item.price.toFixed(2)}</p>
            </div>
            <div className="cart-item-quantity">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => handleDecrease(item.id)}
              >
                <i className="fa fa-minus"></i>
              </button>
              <span className="quantity">{item.quantity}</span>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => handleIncrease(item.id)}
              >
                <i className="fa fa-plus"></i>
              </button>
            </div>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleRemove(item.id)}
            >
              <i className="fa fa-trash"></i>
            </button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="total-price">
          <span>Total: </span>
          <span className="price">₹{totalPrice.toFixed(2)}</span>
        </div>
        <button className="btn btn-success btn-block" onClick={handleCheckout}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
