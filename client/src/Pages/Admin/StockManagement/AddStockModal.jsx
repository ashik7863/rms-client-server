import React, { useState, useEffect } from "react";
import { AddDailySTock} from '../../../Services/Restaurant';
import { toast } from "react-toastify";

const AddStockModal = ({ isVisible, onClose, modalData,fetchMenu }) => {
    console.log(modalData)
  const rst_id = localStorage.getItem("rst_id");

  const [data, setData] = useState({
    rst_id: "",
    item_id: "",
    qty: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const updatedMenuItem = {
      ...data,
      rst_id: rst_id,
      item_id:modalData?.item_id
    };

    const formData = new FormData();

    formData.append("rst_id", updatedMenuItem.rst_id);
    formData.append("item_id", updatedMenuItem.item_id);
    formData.append("qty", updatedMenuItem.qty);
    

    try {
      let res = await AddDailySTock(updatedMenuItem);
      if (res.status === 500) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);
        console.log(res);
        onClose();
        fetchMenu(rst_id);
        setData({
            item_id: "",
          qty: ""
        });
        
      }
    } catch (err) {
      console.log(err.response);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`modal fade ${isVisible ? "show" : ""}`}
      id="menuModal"
      tabIndex="-1"
      aria-labelledby="menuModalLabel"
      aria-hidden="true"
      style={{ display: isVisible ? "block" : "none" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="menuModalLabel">
              Add New Stock
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <form
              onSubmit={handleSubmit}
              className="contact-form aos-init"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="row g-3">
                         
                {/* Item Name */}
                <div className="col-lg-6 input-box">
                  <label>Item Name</label>
                  <input
                    type="text"
                    name="name"
                    value={modalData.name}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                    disabled
                  />
                </div>        

                <div className="col-lg-6 input-box">
                  <label>Remaining Quantity</label>
                  <input
                    type="text"
                    name="name"
                    value={modalData.rem_qty}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                    disabled
                  />
                </div>          

                {/* Portion */}
                <div className="col-lg-6 input-box">
                  <label>Quantity</label>
                  <input
                    type="text"
                    name="qty"
                    value={data.qty}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Enter New Quantity"
                  />
                </div>

                {/* Submit Button */}
                <div className="col-lg-12 text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Item"}
                  </button>
                </div>
                {error && (
                  <div className="col-lg-12 text-center">
                    <p style={{ color: "red" }}>{error}</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStockModal;
