import React, { useState, useEffect } from "react";

const EditPlanModal = ({ isVisible, onClose, initialData, onSave,loading, setLoading }) => {
  const [planData, setPlanData] = useState({
    plan: "",
    amount: "",
    month_count: "",
    id: ""    
  });

  const [error, setError] = useState("");

  // Populate the form with initial data when the modal opens
  useEffect(() => {
    if (initialData) {
        setPlanData(initialData);
    }
  }, [initialData]);

  // Function to handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPlanData({
      ...planData,
      [name]: value,
    });
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(planData);
  };


  return (
    <div
      className={`modal fade ${isVisible ? "show" : ""}`}
      id="editModal"
      tabIndex="-1"
      aria-labelledby="editModalLabel"
      aria-hidden="true"
      style={{ display: isVisible ? "block" : "none" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="editModalLabel">
              Edit Plan
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body add-modal">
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
                          value={planData.plan}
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
                          value={planData.amount}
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
                          value={planData.month_count}
                          onChange={handleInputChange}
                          placeholder='Enter Total Month'
                          required
                        />                      
                    </div>
                  </div>

                <div className="col-lg-12 text-center">
                  <button type="submit" className="btnn" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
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

export default EditPlanModal;
