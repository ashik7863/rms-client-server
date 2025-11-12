import React, { useState, useEffect } from "react";
import { FetchStaffDetails } from "../../Services/Staff";
import { imgPath } from "../../Services/ImgPath";

const MyProfileStaff = () => {
  const [data, setData] = useState({});
  const emp_id = localStorage.getItem("emp_id");

  const fetchStaffDetails = async (id) => {
    try {
      const response = await FetchStaffDetails(id);
      setData(response?.data || {});
    } catch (err) {
      console.error("Failed to fetch staff details", err);
    }
  };

  useEffect(() => {
    fetchStaffDetails(emp_id);
  }, [emp_id]);

  return (
    <div className="profile-container p-5">
      <h2 className="profile-title mt-3">My Profile</h2>
      <form className="profile-form">
        <div className="row">
          {/* Employee ID */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="emp_id" className="profile-label">
              Employee ID
            </label>
            <input
              type="text"
              id="emp_id"
              className="profile-input form-control"
              readOnly
              value={data?.emp_id || ""}
            />
          </div>

          {/* Name */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="name" className="profile-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="profile-input form-control"
              value={data?.name || ""}
              readOnly
            />
          </div>

          {/* Date of Birth */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="dob" className="profile-label">
              Date of Birth
            </label>
            <input
              type="date"
              id="dob"
              className="profile-input form-control"
              value={data?.dob || ""}
              readOnly
            />
          </div>

          {/* Mobile */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="mobile" className="profile-label">
              Mobile
            </label>
            <input
              type="text"
              id="mobile"
              className="profile-input form-control"
              value={data?.mobile || ""}
              readOnly
            />
          </div>

          {/* Email */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="email" className="profile-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="profile-input form-control"
              value={data?.email || ""}
              readOnly
            />
          </div>

          {/* Gender */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="gender" className="profile-label">
              Gender
            </label>
            <input
              type="text"
              id="gender"
              className="profile-input form-control"
              value={data?.gender || ""}
              readOnly
            />
          </div>

          {/* Address */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="address" className="profile-label">
              Address
            </label>
            <textarea
              id="address"
              className="form-control"
              value={data?.address || ""}
              readOnly
            ></textarea>
          </div>

          {/* Role */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="role" className="profile-label">
              Role
            </label>
            <input
              type="text"
              id="role"
              className="profile-input form-control"
              value={data?.role || ""}
              readOnly
            />
          </div>

          {/* Salary */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="salary" className="profile-label">
              Salary
            </label>
            <input
              type="text"
              id="salary"
              className="profile-input form-control"
              value={data?.salary || ""}
              readOnly
            />
          </div>

          {/* Bank */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="bank" className="profile-label">
              Bank Name
            </label>
            <input
              type="text"
              id="bank"
              className="profile-input form-control"
              value={data?.bank || ""}
              readOnly
            />
          </div>

          {/* Account Number */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="acc_no" className="profile-label">
              Account Number
            </label>
            <input
              type="text"
              id="acc_no"
              className="profile-input form-control"
              value={data?.acc_no || ""}
              readOnly
            />
          </div>

          {/* IFSC */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="ifsc" className="profile-label">
              IFSC Code
            </label>
            <input
              type="text"
              id="ifsc"
              className="profile-input form-control"
              value={data?.ifsc || ""}
              readOnly
            />
          </div>

          {/* Aadhaar Image */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="aadhaar" className="profile-label">
              Aadhaar Image
            </label><br/>
            <img
            style={{maxWidth:'100px'}}
              src={
                data?.aadhaar
                  ? `${imgPath}${data.aadhaar}`
                  : "../assets/images/no-image.png"
              }
              alt="Aadhaar"
              className="img-thumbnail w-100"
            />
          </div>

          {/* Voter ID Image */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="voter" className="profile-label">
              Voter ID Image
            </label><br/>
            <img
            style={{maxWidth:'100px'}}
              src={
                data?.voter
                  ? `${imgPath}${data.voter}`
                  : "../assets/images/no-image.png"
              }
              alt="Voter ID"
              className="img-thumbnail w-100"
            />
          </div>

          {/* Qualification Image */}
          <div className="profile-field col-md-4 mb-2">
            <label htmlFor="qualification" className="profile-label">
              Qualification Image
            </label><br/>
            <img
            style={{maxWidth:'100px'}}
              src={
                data?.qualification
                  ? `${imgPath}${data.qualification}`
                  : "../assets/images/no-image.png"
              }
              alt="Qualification"
              className="img-thumbnail w-100"
            />
          </div>

          {/* Save Button */}
          {/* <div className="mt-3 text-center col-md-12">
            <button type="button" className="btn btn-primary">
              Save Profile
            </button>
          </div> */}
        </div>
      </form>
    </div>
  );
};

export default MyProfileStaff;
