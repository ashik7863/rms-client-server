import React, { useState, useEffect } from "react";

const ViewModal = ({ isVisible, onClose, initialData}) => {
    console.log(initialData)
    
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
              View Details
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body add-modal">
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;
