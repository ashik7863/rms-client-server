import React, { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import { imgPath } from "../../../Services/ImgPath";
import { FetchOrderByIdAdmin } from "../../../Services/Order";

export default function OrderDetails() {
  const { id } = useParams();
  const [data, setData] = useState();

  const fetchOrder = async (id) => {
    try {
      const { data } = await FetchOrderByIdAdmin(atob(id));
      setData(data);
      console.log(data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  useEffect(() => {
    fetchOrder(id);
    }, []);

  const selectedItem = [
    {
      id: 1,
      name: "Margherita Pizza",
      menu_name: "Italian Cuisine",
      price: 299.99,
      quantity: 2,
      image: "margherita.jpg",
    },
    {
      id: 2,
      name: "Classic Cheeseburger",
      menu_name: "American Favorites",
      price: 199.99,
      quantity: 1,
      image: "cheeseburger.jpg",
    },
    {
      id: 3,
      name: "Sushi Platter",
      menu_name: "Japanese Specials",
      price: 499.99,
      quantity: 3,
      image: "sushi.jpg",
    },
    {
      id: 4,
      name: "Butter Chicken",
      menu_name: "Indian Delights",
      price: 349.99,
      quantity: 2,
      image: "",
    },
  ];

  return (
    <>
      <div
        className="row g-4 p-4 order-details-page"
        style={{ maxHeight: "90vh", overflowY: "scroll" }}
      >
        <div className="modal-header">
          <h4 className="modal-title" id="editMenuModalLabel">
            Order Details
          </h4>
        </div>

        <div className="col-md-12 customer-details">
          <div className="card custom-card shadow-lg border-0 p-3 customer-details-inner">
            <div>
              <h5 className="fw-bold">Customer Details</h5>
              <p className="mb-1">
                <strong>Name:</strong> {data?.name}
              </p>
              <p>
                <strong>Mobile:</strong> +91 {data?.mobile}
              </p>
              <p>
                <strong>Date:</strong> {data?.cr_date} {data?.cr_time} 
              </p>
            </div>
            <div>
              <h5 className="fw-bold">Other Details</h5>
              <p className="mb-1">
                <strong>Staff: </strong> {data?.staff_name} [{data?.staff_id}]
              </p>
              <p>
                <strong>Table Details:</strong> {data?.tbl_id}
              </p>
              <p>
                <strong>Total Amount:</strong> ₹ {data?.total_amount}
              </p>
            </div>
          </div>
        </div>

        {data && JSON.parse(data?.cart_items).map((item) => (
          <div key={item.id} className="col-md-4 col-sm-6">
            <div className="card custom-card shadow-lg border-0">
              <div className="text-center p-3">
                <img
                  src={
                    item.image !== ""
                      ? `${imgPath}${item.image}`
                      : "../assets/images/no-image.png"
                  }
                  alt={item.name}
                  className="custom-img rounded-circle"
                  style={{
                    height: "120px",
                    width: "120px",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div className="card-body text-center">
                <h5 className="card-title fw-bold mb-2">{item.name}</h5>
                <p className="text-muted mb-2">
                  <strong>Menu:</strong> {item.menu_name || "N/A"}
                </p>
                <p className="text-muted mb-2">
                  <strong>Price:</strong> ₹ {item.price.toFixed(2)}
                </p>
                <p className="text-muted mb-2">
                  <strong>Quantity:</strong> {item.quantity}
                </p>
                <p className="text-success fw-bold">
                  <strong>Amount:</strong> ₹ {item.quantity * item.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
