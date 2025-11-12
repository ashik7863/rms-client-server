import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUserRole, setUserRole } from "../../redux/userSlice";
import { CheckTableStatus } from "../../Services/Table";
import { FetchRestaurantById } from "../../Services/Restaurant";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
import { imgPath } from "../../Services/ImgPath";

function UserLogin() {
  const { rst_id, tbl_id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userRole = useSelector((state) => state.user.role);

  const [status, setStatus] = useState(false);
  const [image, setImage] = useState();

  const fetchStatus = async (id) => {
    try {
      const { data } = await CheckTableStatus(id);
      console.log(data.status);
      if (data.status == "Available") {
        setStatus(true);
      }
    } catch (err) {
      console.error("Failed to fetch table", err);
    }
  };
  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setImage(data[0]);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };

  useEffect(() => {
    let tblStatus = fetchStatus(tbl_id);
    fetchRestaurantDetails(rst_id);
    if (userRole == "Admin") {
      navigate("/admin");
    } else if (userRole == "Super Admin") {
      navigate("/super-admin");
    } else if (userRole == "Staff") {
      navigate("/staff");
    }
  }, []);

  const [data, setData] = useState({
    mobile: "",
    name: "",
    nop: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const validateMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  const login = (e) => {
    e.preventDefault();

    if (!validateMobile(data.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      dispatch(setUserRole({ role: "Customer" }));
      localStorage.setItem("role", "Customer");
      localStorage.setItem("mobile", btoa(data.mobile));
      localStorage.setItem("user", btoa(data.name));
      localStorage.setItem("nop", btoa(data.nop));
      localStorage.setItem("rst_id", rst_id);
      localStorage.setItem("tbl_id", tbl_id);
      setLoading(false);
      navigate("/user");
      toast.success("Logged in successfully!");
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Table Reservation</title>
      </Helmet>
      {status == true ? (
        <div className="forgot-password-container">
          <img
            src={
              image?.logo != null
                ? `${imgPath}${image?.logo}`
                : "../../../assets/images/logo.png"
            }
            alt="Restaurant Logo"
            className="restaurant-logo mb-3"
            style={{ maxWidth: "150px", height: "auto" }}
          />
          <div className="card forgot-password-card shadow">
            <div className="modal-header text-center">
              <h1 className="modal-title">Table Booking</h1>
            </div>
            <div className="p-4">
              <form onSubmit={login}>
                <div className="form-group mb-2">
                  <label htmlFor="mobile" className="mb-1">
                    Mobile
                  </label>
                  <input
                    type="text"
                    id="mobile"
                    value={data.mobile}
                    name="mobile"
                    onChange={handleInputChange}
                    className={`form-control ${error ? "is-invalid" : ""}`}
                    placeholder="Enter Mobile No."
                    required
                  />
                  {error && <div className="invalid-feedback">{error}</div>}
                </div>

                <div className="form-group mb-2">
                  <label htmlFor="name" className="mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={data.name}
                    name="name"
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Enter Name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="name" className="mb-1">
                    No. of Person
                  </label>
                  <input
                    type="number"
                    id="name"
                    value={data.nop}
                    name="nop"
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Number of Person"
                    required
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block mt-4"
                    disabled={loading}
                  >
                    {loading ? "Loading..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <div className="text-center">
            <h4 className="text-danger">
              Table is not available at the moment.
            </h4>
          </div>
        </div>
      )}
    </>
  );
}

export default UserLogin;
