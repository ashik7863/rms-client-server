import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StaffForgotpassword } from "../../../Services/Staff";
import { toast } from 'react-toastify';

function StaffForgPass() {
  const [data, setData] = useState({
    email: '', 
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let res = await StaffForgotpassword(data); // Call the API
      if (res.status === 200) {
        let {emp_id}=res.data;
        emp_id=btoa(emp_id);
        toast.success(res.msg);
        setTimeout(()=>{
          navigate(`/otp-verify-staff/${emp_id}`);
        },1500)
                
      } else {
        toast.error(res.msg); // Show error notification
      }
    } catch (err) {
      console.log(err);
      toast.error('Failed to send otp'); // Show error notification
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="forgot-password-container">
      <div className="card forgot-password-card">
        <h2 className="text-center mb-4 modal-header">Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="mb-1">Email ID</label>
            <input
              type="email"
              id="email"
              value={data.email}
              name="email"
              onChange={handleInputChange}
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="text-center">
          <button type="submit" className="btn btn-primary btn-block mt-4" disabled={loading}>
          {loading ? 'Loading...' : 'Submit'}
          </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
}

export default StaffForgPass;
