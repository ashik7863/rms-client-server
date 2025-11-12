import React, { useState, useEffect } from "react";

const EditRestaurantModal = ({ isVisible, onClose, initialData, onSave,loading, setLoading }) => {
  const [restaurantData, setRestaurantData] = useState({
    owner: "",
    email: "",
    mobile: "",
    password: "",
    restaurant_name: "",
    address: "",
    status:'',
    logo: null,
    documents: [],
    is_logged:''
  });

  const [error, setError] = useState("");

  // Populate the form with initial data when the modal opens
  useEffect(() => {
    if (initialData) {
      setRestaurantData(initialData);
      console.log(initialData)
    }
  }, [initialData]);

  // Function to handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRestaurantData({
      ...restaurantData,
      [name]: value,
    });
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(restaurantData);
  };

  const handleLogoChange = (e) => {
    setRestaurantData((prevState) => ({
      ...prevState,
      logo: e.target.files[0],
    }));
  };

  const handleDocumentsChange = (e) => {
    setRestaurantData((prevState) => ({
      ...prevState,
      documents: [...e.target.files],
    }));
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
              Edit Restaurant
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
                  <div className="input-box">
                    <label>Owner Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="owner"
                      value={restaurantData.owner}
                      onChange={handleInputChange}
                      placeholder="Owner Name"
                      required
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={restaurantData.email}
                      onChange={handleInputChange}
                      placeholder="Owner Email"
                      required
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Mobile</label>
                    <input
                      type="text"
                      className="form-control"
                      name="mobile"
                      value={restaurantData.mobile}
                      onChange={handleInputChange}
                      placeholder="Mobile Number"
                      required
                    />
                  </div>
                </div>                

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Restaurant Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="restaurant_name"
                      value={restaurantData.restaurant_name}
                      onChange={handleInputChange}
                      placeholder="Restaurant Name"
                      required
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Status</label>
                    <select className="form-control" name="status" required onChange={handleInputChange}>
                      <option value="">---Select Status---</option>
                      <option value="Active" selected={restaurantData?.status == 'Active'}>Active</option>
                      <option value="In-Active" selected={restaurantData?.status != 'Active'}>In-Active</option>
                    </select>
                    
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Is Logged</label>
                    <select className="form-control" name="is_logged" required onChange={handleInputChange}>
                      <option value="">---Select Status---</option>
                      <option value="Yes" selected={restaurantData?.is_logged == 'Yes'}>Yes</option>
                      <option value="No" selected={restaurantData?.is_logged == 'No'}>No</option>
                    </select>
                    
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Logo (500 X 150)</label>
                    <input
                      type="file"
                      className="form-control"
                      name="logo"
                      onChange={handleLogoChange}
                      
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Documents (pdf)</label>
                    <input
                      type="file"
                      className="form-control"
                      name="documents[]"
                      multiple
                      onChange={handleDocumentsChange}
                      
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>Restaurant Address</label>
                    <textarea
                      className="form-control"
                      name="address"
                      value={restaurantData.address}
                      onChange={handleInputChange}
                      placeholder="Restaurant Address"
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

export default EditRestaurantModal;
