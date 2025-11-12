import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FetchOrderByMobile } from "../../Services/Order";
import Loader from "../../ShareModule/Loader";
import { FetchRestaurantById } from "../../Services/Restaurant";
import UserHeader from "./UserHeader";
import { imgPath, orderApiPath } from "../../Services/ImgPath";
import { toast } from "react-toastify";
import axios from "axios";
import CountdownTimer from "./CountdownTimer";
import PrintBill from "../../Services/PrintBill";
import Cart from "./Cart";

const OrderHistory = () => {
  const [itemList, setItemList] = useState([]);
  const [restaurant, setRestaurant] = useState([]);
  const [loading, setLoading] = useState(true);
  const rst_id = localStorage.getItem("rst_id");

  const fetchMenuItem = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchOrderByMobile(id);
      setItemList(data);
      console.log(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setRestaurant(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };

  useEffect(() => {
    let mobile = atob(localStorage.getItem("mobile"));
    fetchMenuItem(mobile);
    fetchRestaurantDetails(rst_id);
  }, []);

  // Badge color based on status
  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return <span className="badge bg-warning text-dark">Pending</span>;
      case "Approved":
        return <span className="badge bg-success">Approved</span>;
      case "Cooking (approx 10 min)":
        return (
          <span className="badge bg-info text-dark">
            Cooking (approx 10 min)
          </span>
        );
      case "Delivered":
        return <span className="badge bg-success">Delivered</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  // const printBill = (order) => {
  //   const printWindow = window.open("", "_blank", "width=600,height=800");
  //   printWindow.document.write(`
  //     <html>
  //       <head>
  //         <title>Order Bill</title>
  //         <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
  //         <style>
  //           body {
  //             font-family: 'Arial', sans-serif;
  //             background-color: #f3f3f3;
  //             margin: 0;
  //             padding: 20px;
  //             color: #333;
  //           }

  //           .bill-container {
  //             max-width: 480px;
  //             margin: auto;
  //             background-color: #fff;
  //             border-radius: 8px;
  //             box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  //             padding: 20px;
  //           }

  //           h2, h5 {
  //             text-align: center;
  //             color: #444;
  //             margin-bottom: 10px;
  //             font-weight: 700;
  //           }

  //           .divider {
  //             border-top: 1px dashed #ddd;
  //             margin: 15px 0;
  //           }

  //           .customer-details, .order-summary {
  //             margin-bottom: 15px;
  //           }

  //           .info-row {
  //             display: flex;
  //             justify-content: space-between;
  //             margin: 8px 0;
  //           }

  //           .items-ordered {
  //             margin-top: 15px;
  //           }

  //           table {
  //             width: 100%;
  //             border-collapse: collapse;
  //             margin-top: 15px;
  //           }

  //           th, td {
  //             padding: 8px;
  //             text-align: left;
  //             border-bottom: 1px solid #eee;
  //           }

  //           th {
  //             font-weight: bold;
  //             color: #333;
  //           }

  //           .nowrap {
  //             white-space: nowrap;
  //           }

  //           .total-amount {
  //             font-size: 1.2rem;
  //             font-weight: bold;
  //             color: #28a745;
  //             text-align: right;
  //             margin-top: 15px;
  //           }

  //           .footer {
  //             text-align: center;
  //             margin-top: 20px;
  //             font-size: 0.9rem;
  //             color: #888;
  //           }

  //           .footer p {
  //             margin: 0;
  //           }
  //         </style>
  //       </head>
  //       <body>
  //         <div class="bill-container">
  //           <h2>${restaurant[0]?.restaurant_name}</h2>
  //           <p class="text-center">${restaurant[0]?.address}</p>

  //           <div class="divider"></div>

  //           <div class="customer-details">
  //             <h5>Customer Details</h5>
  //             <div class="info-row">
  //               <span><strong>Name:</strong></span>
  //               <span>${order.name}</span>
  //             </div>
  //             <div class="info-row">
  //               <span><strong>Contact:</strong></span>
  //               <span>${order.mobile}</span>
  //             </div>
  //           </div>

  //           <div class="order-summary">
  //             <h5>Order Summary</h5>
  //             <div class="info-row">
  //               <span><strong>Order Date:</strong></span>
  //               <span>${new Date(order.cr_date).toLocaleDateString()}</span>
  //             </div>
  //             <div class="info-row">
  //               <span><strong>Order Time:</strong></span>
  //               <span>${order.cr_time}</span>
  //             </div>
  //             <div class="info-row">
  //               <span><strong>Transaction ID:</strong></span>
  //               <span>${order.tran_id}</span>
  //             </div>
  //           </div>

  //           <div class="items-ordered">
  //             <h5>Items Ordered</h5>
  //             <table>
  //               <thead>
  //                 <tr>
  //                   <th>Item</th>
  //                   <th>Quantity</th>
  //                   <th class="nowrap">Price (₹)</th>
  //                   <th class="nowrap">Amount (₹)</th>
  //                 </tr>
  //               </thead>
  //               <tbody>
  //                 ${JSON.parse(order.cart_items)
  //                   .map(
  //                     (item) => `
  //                       <tr>
  //                         <td>${item.name}</td>
  //                         <td>${item.quantity}</td>
  //                         <td class="nowrap">₹ ${item.price.toFixed(2)}</td>
  //                         <td class="nowrap">₹ ${(
  //                           item.price * item.quantity
  //                         ).toFixed(2)}</td>
  //                       </tr>`
  //                   )
  //                   .join("")}
  //               </tbody>
  //             </table>
  //           </div>

  //           <div class="total-amount">
  //             Grand Total: ₹ ${JSON.parse(order.cart_items)
  //               .reduce((total, item) => total + item.price * item.quantity, 0)
  //               .toFixed(2)}
  //           </div>

  //           <div class="footer">
  //             <p>Thank you for dining with us!</p>
  //             <p>We hope to serve you again soon!</p>
  //           </div>
  //         </div>
  //       </body>
  //     </html>
  //   `);
  //   printWindow.document.close();
  //   printWindow.print();
  // };

  const printBill = (order, restaurant) => {
    PrintBill(order, restaurant);
  };
  const [cartActive, setCartActive] = useState(false);
  const toggleCart = () => {
    setCartActive(!cartActive);
  };

  const payNow = (totalPrice, orderId, name, tbl_id) => {
    const options = {
      key: "rzp_test_TV0YmDeOxM4XQi",
      amount: totalPrice * 100,
      currency: "INR",
      name: "Restaurant Management System",
      description: "Purchase Description",
      image: "https://example.com/logo.png",

      handler: async (response) => {
        try {
          const paymentSuccessUrl = `${orderApiPath}/payment-success`;
          const paymentResponse = await axios.post(paymentSuccessUrl, {
            order_id: orderId,
            tbl_id: tbl_id,
            payment_id: response.razorpay_payment_id,
          });

          if (paymentResponse.data.status === 200) {
            toast.success("Payment successful!");
            setTimeout(() => {
              let mobile = atob(localStorage.getItem("mobile"));
              fetchMenuItem(mobile);
            }, 1500);
            localStorage.removeItem('order_id');
          } else {
            toast.error("Payment successful, but failed to record details.");
          }
        } catch (error) {
          console.error("Error while saving payment details", error);
        }
      },
      prefill: {
        name: name,
        email: "john.doe@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <UserHeader toggleCart={toggleCart} />
      <div className="container my-5">
        <div className="order-header">
          <Link to={"/user"}>Back</Link>
          <h2 className="text-center mb-4">Order History</h2>
        </div>
        <div style={{ maxHeight: "80vh", overflowY: "scroll" }}>
          {itemList?.map((order, orderIndex) => (
            <div key={orderIndex} className="order-summary card mb-4 shadow">
              <div className="card-body">
                <h5 className="card-title">Order Details</h5>
                <p>
                  <strong>Order Date:</strong>{" "}
                  {new Date(order.cr_date).toLocaleDateString()}
                </p>
                <p>
                  <strong>Order Time:</strong> {order.cr_time}
                </p>
                {order?.tran_id && (
                  <p>
                    <strong>Transaction ID:</strong> {order.tran_id}
                  </p>
                )}
                {order.status == "Pending" && (
                  <>
                    <p>
                      <strong>Waiting Time:</strong> {order.maxWait} Minutes
                    </p>
                    <CountdownTimer
                      cr_time={order.cr_time}
                      maxWait={order.maxWait}
                    />
                  </>
                )}

                <p>
                  <strong>Status:</strong> {getStatusBadge(order.status)}
                </p>
              </div>
              <h5 className="mb-3 p-2">Items Ordered:</h5>
              <div className="row p-2 mb-4">
                {JSON.parse(order.cart_items).map((item, index) => (
                  <div
                    className="col-lg-4 col-md-6 col-sm-12 mb-4"
                    key={item.id}
                  >
                    <div className="card shadow-sm border-light">
                      <div className="text-center p-2">
                        <img
                          src={`${imgPath}${item.image}`}
                          alt={item.itemName}
                          className=""
                          style={{ height: "130px" }}
                        />
                      </div>
                      <div className="card-body">
                        <h5 className="card-title">{item.name}</h5>
                        <p className="card-text">
                          <strong>Quantity:</strong> {item.quantity} <br />
                          <strong>Price:</strong> ₹ {item.price.toFixed(2)}{" "}
                          <br />
                          <strong>Total Amount:</strong> ₹{" "}
                          {(item.price * item.quantity).toFixed(2)} <br />
                 
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {order.status == "Served" && order.tran_id == null && (
                <>
                  <button
                    className="btn btn-success btn-block mt-4"
                    onClick={() =>
                      payNow(
                        order.total_amount,
                        order.order_id,
                        order.name,
                        order.tbl_id
                      )
                    }
                  >
                    Pay Now
                  </button>
                </>
              )}

              {order?.tran_id && (
                <button
                  className="btn btn-success btn-block mt-4"
                  onClick={() => printBill(order, restaurant)}
                >
                  Print Bill
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      <Cart cartActive={cartActive} toggleCart={toggleCart} />
    </>
  );
};

export default OrderHistory;
