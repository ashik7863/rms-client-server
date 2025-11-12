import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { UpdateMenu } from "../../../Services/Menu";

function EditMenu({ isVisible, item, onClose }) {
  const [menuData, setMenuData] = useState(item || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Update menuData when item changes
  useEffect(() => {
    if (isVisible && item) {
      setMenuData(item);
    }
  }, [isVisible, item]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMenuData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const rst_id = localStorage.getItem("rst_id");

      const updatedMenuData = {
        ...menuData,
        rst_id,
      };

      const res = await UpdateMenu(updatedMenuData);
      
      if (res.status === 500) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);        
        onClose(true); 
      }
    } catch (err) {
      console.error(err);
      setError("Failed to update menu");
    } finally {
      setLoading(false);
    }
  };

  if (!isVisible) return null;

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
            <h5 className="modal-title" id="menuModalLabel">Edit Menu</h5>
            <button type="button" className="btn-close" onClick={() => onClose(false)}></button>
          </div>
          <div className="modal-body">
            <form
              onSubmit={handleSubmit}
              className="contact-form aos-init"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="row g-3">
                {["menu_name", "description"].map((field) => (
                  <div key={field} className="col-lg-12">
                    <div className="input-box">
                      <label>{field.replace("_", " ").toUpperCase()}</label>
                      {field === "description" ? (
                        <textarea
                          className="form-control"
                          name={field}
                          value={menuData[field] || ""}
                          onChange={handleInputChange}
                          placeholder={`Enter ${field.replace("_", " ")}`}
                          required
                        />
                      ) : (
                        <input
                          type="text"
                          className="form-control"
                          name={field}
                          value={menuData[field] || ""}
                          onChange={handleInputChange}
                          placeholder={`Enter ${field.replace("_", " ")}`}
                          required
                        />
                      )}
                    </div>
                  </div>
                ))}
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
}

export default EditMenu;
