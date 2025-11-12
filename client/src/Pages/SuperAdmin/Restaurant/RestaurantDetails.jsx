import React from "react";
import { imgPath } from "../../../Services/ImgPath";

const RestaurantDetails = ({ isVisible, onClose, initialData }) => {
  const {
    logo,
    docs,
    plan_details,
    role,
    otp,
    is_ver,
    password,
    id,
    ...restaurantData
  } = initialData;

  const documents = JSON.parse(docs);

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
              Restaurant Details
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body add-modal">
            {/* Restaurant Basic Details */}
            <table className="table table-bordered">
              <tbody>
                {Object.entries(restaurantData).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key.replace("_", " ").toUpperCase()}</th>
                    <td>{value || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Restaurant Logo */}
            <h5>Restaurant Logo</h5>
            {logo!="" ? (
              <img
                src={`${imgPath}${logo}`}
                alt="Restaurant Logo"
                className="img-fluid mb-3"
                style={{ maxWidth: "200px", height: "auto" }}
              />
            ) : (
              <img
                src="../assets/images/no-image.png"
                alt="Restaurant Logo"
                className="img-fluid mb-3"
                style={{ maxWidth: "100px" }}
              />
            )}
            {/* Documents Section */}
            <h5>Documents</h5>
            <div className="mb-3">
              <div className="row">
                {documents?.map((doc, index) => (
                  <div className="col-sm-6" key={index}>
                    <div
                      className="card"
                      style={{
                        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                        borderRadius: "8px",
                        border: "none",
                      }}
                    >
                      <div className="card-body text-center">
                        <label> Document {index + 1}</label>
                      </div>
                      <div
                        className="card-footer"
                        style={{
                          textAlign: "center",
                          background: "transparent",
                          borderTop: "none",
                        }}
                      >
                        <a
                          href={`${imgPath}${doc}`}
                          download
                          target="_blank"
                          className="btn btn-primary"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan Details */}
            <h5>Plan Details</h5>
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Plan Name</th>
                  <th>Status</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Restaurant ID</th>
                </tr>
              </thead>
              <tbody>
                {plan_details?.map((plan, index) => (
                  <tr key={plan.id}>
                    <td>{index + 1}</td>
                    <td>{plan.plan_name}</td>
                    <td>{plan.status}</td>
                    <td>{plan.start_date}</td>
                    <td>{plan.end_date}</td>
                    <td>{plan.rst_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
