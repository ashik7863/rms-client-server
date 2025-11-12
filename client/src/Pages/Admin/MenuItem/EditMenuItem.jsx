import React, { useState, useEffect } from "react";
import { UpdateMenuItem } from "../../../Services/MenuItem";
import { toast } from "react-toastify";

const EditMenuItemModal = ({ isVisible, onClose, selectedItem,fetchMenuItem }) => {

  const [menuData, setMenuData] = useState({
    menu_id: "",
    item_type: "",
    name: "",
    image: "",
    oldimage: selectedItem?.image,
    description: "",
    calorie: "",
    portion: "",
    price: "",
    swi_perc: "",
    swi_rate: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Set menu data directly from selectedItem when the modal is visible
  useEffect(() => {
    if (isVisible && selectedItem) {
      setMenuData(selectedItem);
      setMenuData((prevData) => ({
        ...prevData,
        oldimage: selectedItem?.image,
      }));
    }
  }, [isVisible, selectedItem]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMenuData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (name === "rate" || name === "swiggyZomatoPercentage") {
      calculateSwiggyZomatoRate(value, name);
    }
  };

  const calculateSwiggyZomatoRate = (value, name) => {
    let rate = menuData.rate;
    let percentage = menuData.swiggyZomatoPercentage;

    if (name === "rate") {
      rate = value;
    } else if (name === "swiggyZomatoPercentage") {
      percentage = value;
    }

    if (rate && percentage) {
      let additionalCost = (rate * percentage) / 100;
      let calculatedRate = parseFloat(rate) + additionalCost;
      setMenuData((prevData) => ({
        ...prevData,
        swiggyZomatoRate: calculatedRate,
      }));
    }
  };

  const handleFileChange = (e) => {
    setMenuData({
      ...menuData,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData();
    Object.entries(menuData).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    const rst_id = btoa(localStorage.getItem("rst_id"));
    try {
      const res = await UpdateMenuItem(formData);
      if (res.status == 200) {
        toast.success(res.msg);
        onClose();
        fetchMenuItem(rst_id);
      } else {
        toast.error(res.msg);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to update menu item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`modal fade ${isVisible ? "show" : ""}`}
      id="editMenuModal"
      tabIndex="-1"
      aria-labelledby="editMenuModalLabel"
      aria-hidden="true"
      style={{ display: isVisible ? "block" : "none" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="editMenuModalLabel">
              Edit Menu Item
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit} className="contact-form aos-init" data-aos="fade-up" data-aos-duration="1000">
              <div className="row g-3">
                {/* Menu selection could be made here if needed */}
                <div className="col-lg-6 input-box">
                  <label>Menu</label>
                  <input
                    type="text"
                    value={menuData.menu_name} // Assuming selectedItem contains menu_name
                    className="form-control"
                    readOnly
                  />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Item Type</label>
                  <select
                    name="item_type"
                    value={menuData.item_type}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  >
                    <option value="Veg">Veg</option>
                    <option value="Nonveg">Nonveg</option>
                  </select>
                </div>

                <div className="col-lg-6 input-box">
                  <label>Item Name</label>
                  <input type="text" name="name" value={menuData.name} onChange={handleInputChange} className="form-control" required />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Price</label>
                  <input type="number" name="price" value={menuData.price} onChange={handleInputChange} className="form-control" required />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Swiggy/Zomato Percentage</label>
                  <input type="number" name="swi_perc" value={menuData.swi_perc} onChange={handleInputChange} className="form-control" />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Swiggy/Zomato Rate</label>
                  <input type="number" name="swi_rate" value={menuData.swi_rate} onChange={handleInputChange} className="form-control" readOnly />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Calorie</label>
                  <input type="text" name="calorie" value={menuData.calorie} onChange={handleInputChange} className="form-control" />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Portion</label>
                  <input type="text" name="portion" value={menuData.portion} onChange={handleInputChange} className="form-control" />
                </div>

                <div className="col-lg-6 input-box">
                  <label>Upload Image (160 X 160)</label>
                  <input type="file" name="image" onChange={handleFileChange} className="form-control" />
                </div>

                <div className="col-lg-12 input-box">
                  <label>Description</label>
                  <textarea name="description" value={menuData.description} onChange={handleInputChange} className="form-control" required />
                </div>

                <div className="col-lg-12 text-center">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Saving..." : "Update Item"}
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

export default EditMenuItemModal;
