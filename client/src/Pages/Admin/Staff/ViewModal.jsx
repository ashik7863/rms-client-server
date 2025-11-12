import React from 'react';

const ViewModal = ({ show, onClose, data, title }) => {
  const isImage = (value) => {
    // Check if the value is a valid image URL or path
    return value && (value.endsWith('.jpg') || value.endsWith('.png') || value.endsWith('.jpeg'));
  };

  return (
    <div
      className={`modal fade ${show ? 'show' : ''}`}
      style={{ display: show ? 'block' : 'none', opacity: show ? '1' : '0' }}
      tabIndex="-1"
      aria-labelledby="viewDetailsModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="viewDetailsModalLabel">{title || 'Details'}</h5>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <div className="details-list">
              {Object.entries(data).map(([key, value]) => (
                <div key={key} className="mb-2">
                  <strong>{key.replace(/_/g, ' ')}:</strong> 
                  {isImage(value) ? (
                    <div>
                      <img
                        src={value}
                        alt={key}
                        style={{ width: '150px', height: 'auto', borderRadius: '8px' }}
                      />
                    </div>
                  ) : (
                    value || 'N/A'
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;
