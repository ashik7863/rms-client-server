import React, { useState } from "react";
import { AddPlan } from "../../../Services/Plan";
import { toast } from "react-toastify";

const PlanModal = ({ isVisible, onClose }) => {
  const [menuData, setMenuData] = useState({
    plan: "",
    amount: "",
    month_count: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMenuData({
      ...menuData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
  
      let res = await AddPlan(menuData);
      if (res.status === 500) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);
        setMenuData({
            plan: "",
            amount: "",
            month_count: "",
        });
        onClose();
      }
    } catch (err) {
      console.log(err);
      setError("Failed to create plan");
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
              Add New Plan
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
              <div className="col-lg-12">
                    <div className="input-box mb-2">
                      <label>Plan Name</label>                      
                        <input
                          type='text'
                          className="form-control"
                          name={'plan'}
                          value={menuData.plan}
                          onChange={handleInputChange}
                          placeholder='Enter Plan Name'
                          required
                        />                      
                    </div>
                    <div className="input-box mb-2">
                      <label>Amount</label>                      
                        <input
                          type='number'
                          className="form-control"
                          name='amount'
                          value={menuData.amount}
                          onChange={handleInputChange}
                          placeholder='Enter Plan Amount'
                          required
                        />                      
                    </div>
                    <div className="input-box mb-2">
                      <label>Month Count</label>                      
                        <input
                          type='number'
                          className="form-control"
                          name='month_count'
                          value={menuData.month_count}
                          onChange={handleInputChange}
                          placeholder='Enter Total Month'
                          required
                        />                      
                    </div>
                  </div>
                <div className="col-lg-12 text-center">
                  <button type="submit" className="btnn" disabled={loading}>
                    {loading ? "Submitting..." : "Submit"}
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

export default PlanModal;
