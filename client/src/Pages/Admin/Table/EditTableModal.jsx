import React, { useState, useEffect } from "react";
import { FetchStaff } from '../../../Services/Staff';  
import { UpdateTable } from '../../../Services/Table';
import { toast } from "react-toastify";

const EditTableModal = ({ isVisible, onClose, selectedItem }) => {
  const [tableData, setTableData] = useState({
    staff: "",
    tbl_no: "",
    seat: "",
    status: "",
  });
  const [loading, setLoading] = useState(false);

  console.log(selectedItem);

  const rst_id = btoa(localStorage.getItem("rst_id"));
  const[staff,setStaff]=useState();
  const fetchStaff = async (id) => {
    try {
      const { data } = await FetchStaff(id);
      setStaff(data);
      console.log(data)
    } catch (err) {
      console.error('Failed to fetch staff', err);
    }
  };
  useEffect(()=>{
    fetchStaff(rst_id);
  },[])

  useEffect(() => {
    if (selectedItem) {
      setTableData({ ...tableData, ...selectedItem });
    }
  }, [selectedItem]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTableData({ ...tableData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    Object.keys(tableData).forEach((key) => {
      formData.append(key, tableData[key]);
    });

    try {
      const res = await UpdateTable(formData);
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
              Edit Table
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
                <div className="col-lg-12 input-box">
                  <label>SELECT STAFF</label>
                  <select
                    name="staff"
                    value={tableData.staff}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  >
                    <option value="">---SELECT STAFF---</option>
                    {staff?.map((emp) => (
                      <option key={emp.id} value={emp.emp_id} selected={tableData.staff_id == emp.emp_id}>
                        {emp.name} [{emp.emp_id}]
                      </option>
                    ))}
                  </select>
                </div>
                {["tbl_no", "seat"].map((field) => (
                  <div key={field} className="col-lg-12">
                    <div className="input-box">
                      <label>{field.replace("_", " ").toUpperCase()}</label>
                      <input
                        type="text"
                        className="form-control"
                        name={field}
                        value={tableData[field]}
                        onChange={handleInputChange}
                        placeholder={`Enter ${field.replace("_", " ")}`}
                        required
                      />
                    </div>
                  </div>
                ))}

                <div className="col-lg-12">
                  <div className="input-box">
                    <label>STATUS</label>
                    <select
                      name="status"
                      className="form-control"
                      value={tableData.status}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Status</option>
                      <option value="Available">Available</option>
                      <option value="Reserved">Reserved / Out of Order</option>
                    </select>
                  </div>
                </div>

                <div className="col-lg-12 text-center">
                  <button type="submit" className="btnn" disabled={loading}>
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

export default EditTableModal;
