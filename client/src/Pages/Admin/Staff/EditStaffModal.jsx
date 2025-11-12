import React, { useState, useEffect } from "react";
import { UpdateStaff } from "../../../Services/Staff";
import { toast } from "react-toastify";

const EditStaffModal = ({ isVisible, onClose, selectedItem }) => {
  const [staffData, setStaffData] = useState({
    name: "",
    dob: "",
    mobile: "",
    gender: "",
    email: "",
    address: "",
    role: "",
    salary: "",
    bank: "",
    acc_no: "",
    ifsc: "",
    status: "",
    certificate: "",
    image: "",
    oldCertificate: selectedItem?.certificate,
    oldImage: selectedItem?.image,
    oldAadhaar:selectedItem?.aadhaar,
    oldVoter:selectedItem?.voter
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedItem) {
      setStaffData({ ...staffData, ...selectedItem });
    }
  }, [selectedItem]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setStaffData({ ...staffData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setStaffData({ ...staffData, [name]: files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    Object.keys(staffData).forEach((key) => {
      formData.append(key, staffData[key]);
    });

    try {
      const res = await UpdateStaff(formData);
      if (res.status === 200) {
        toast.success(res.msg);
        onClose();
      } else {
        toast.error(res.msg);
      }
    } catch (err) {
      toast.error("Failed to update staff");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`modal fade ${isVisible ? "show" : ""}`}
      id="staffModal"
      tabIndex="-1"
      aria-labelledby="staffModalLabel"
      aria-hidden="true"
      style={{ display: isVisible ? "block" : "none" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="staffModalLabel">
              {selectedItem ? "Edit Staff" : "Add New Staff"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                {/* Personal Info Section */}
                <div className="col-lg-12 mb-3">
                  <div className="card shadow-sm">
                    <div className="card-header text-white d-flex align-items-center" style={{background: "linear-gradient(135deg, #fda085, #f6d365)" }}>
                    <iconify-icon style={{ fontSize: "20px" }} icon="mdi:account-circle-outline" className="me-2"></iconify-icon>
                      <h5 className="mb-0 ms-1">Personal Info</h5>
                    </div>
                    <div className="card-body">
                      <div className="row g-3">
                        <div className="col-lg-4">
                          <label>Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={staffData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Date of Birth</label>
                          <input
                            type="date"
                            className="form-control"
                            name="dob"
                            value={staffData.dob}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Mobile</label>
                          <input
                            type="tel"
                            className="form-control"
                            name="mobile"
                            value={staffData.mobile}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="col-lg-4">
                          <label>Email</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={staffData.email}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Address</label>
                          <input
                            type="text"
                            className="form-control"
                            name="address"
                            value={staffData.address}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Role</label>
                          <input
                            type="text"
                            className="form-control"
                            name="address"
                            value={staffData.role}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Salary</label>
                          <input
                            type="text"
                            className="form-control"
                            name="address"
                            value={staffData.salary}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Gender</label>
                          <select
                            className="form-control"
                            name="gender"
                            value={staffData.gender}
                            onChange={handleInputChange}
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                        <div className="col-lg-4">
                          <label>Image</label>
                          <input
                            type="file"
                            className="form-control"
                            name="image"
                            onChange={handleFileChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Status</label>
                          <select
                            className="form-control"
                            name="gender"
                            value={staffData.status}
                            onChange={handleInputChange}
                          >
                            <option value="">---Select Status---</option>
                            <option value="Active">Active</option>
                            <option value="In Active">In Active</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bank Info Section */}
                <div className="col-lg-12 mb-3">
                  <div className="card shadow-sm">
                    <div className="card-header text-white d-flex align-items-center" style={{background: "linear-gradient(135deg, #fda085, #f6d365)" }}>
                    <iconify-icon icon="mdi:bank" className="me-2"></iconify-icon>
                      <h5 className="mb-0 ms-1">Bank Info</h5>
                    </div>
                    <div className="card-body">
                      <div className="row g-3">
                        <div className="col-lg-4">
                          <label>Bank Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="bank"
                            value={staffData.bank}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>Account Number</label>
                          <input
                            type="text"
                            className="form-control"
                            name="acc_no"
                            value={staffData.acc_no}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="col-lg-4">
                          <label>IFSC Code</label>
                          <input
                            type="text"
                            className="form-control"
                            name="ifsc"
                            value={staffData.ifsc}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Section */}
                <div className="col-lg-12 mb-3">
                  <div className="card shadow-sm">
                    <div className="card-header text-white d-flex align-items-center" style={{background: "linear-gradient(135deg, #fda085, #f6d365)" }}>
                    <iconify-icon icon="mdi:file-document-outline" className="me-2"></iconify-icon>
                      <h5 className="mb-0 ms-1">Certificate</h5>
                    </div>
                    <div className="card-body">
                      <div className="row">
                      <div className="col-lg-4">
                        <label>Aadhaar Card</label>
                        <input
                          type="file"
                          className="form-control"
                          name="aadhaar"
                          onChange={handleFileChange}
                        />
                      </div>
                      <div className="col-lg-4">
                        <label>Voter Card</label>
                        <input
                          type="file"
                          className="form-control"
                          name="voter"
                          onChange={handleFileChange}
                        />
                      </div>
                      <div className="col-lg-4">
                        <label>Certificate Upload</label>
                        <input
                          type="file"
                          className="form-control"
                          name="certificate"
                          onChange={handleFileChange}
                        />
                      </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="col-lg-12 text-center">
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditStaffModal;
