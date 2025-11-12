import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FetchAllPlan } from "../../../Services/Plan";
import axios from 'axios';
import { toast } from 'react-toastify';
import "./PurchaseStyle.css";
import Loader from "../../../ShareModule/Loader";
import { imgPath } from "../../../Services/ImgPath";

const PurchasePlan = () => {
    const navigate = useNavigate();
  const [plan, setPlan] = useState();
  const [loading, setLoading] = useState(true);
  const fetchPlan = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchAllPlan(id);
      setPlan(data);
    } catch (err) {
      console.error("Failed to fetch plans", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  if (loading) {
    return (
      <Loader/>
    );
  }

  const handleCheckout = async (planId,totalPrice,plan,month_count) => {

    try {
        let rst_id=localStorage.getItem('rst_id');
      const options = {
        key: "rzp_test_TV0YmDeOxM4XQi",
        amount: totalPrice * 100,
        currency: "INR",
        name: "Restaurant Management System",
        description: "Purchase Description",
        image: "https://example.com/logo.png",

        handler: async (response) => {
          try {
            const paymentSuccessUrl = `${imgPath}api/new-plan-purchase`;
            const paymentResponse = await axios.post(paymentSuccessUrl, {
              plan_id: planId,
              payment_id: response.razorpay_payment_id,
              totalAmount: totalPrice,
              rst_id:rst_id,
              plan:plan,
              month_count:month_count
            });

            if (paymentResponse.data.status === 200) {
              toast.success('Payment successful! Your plan is activated.');
              setTimeout(()=>{
                navigate("/admin");
              },1500)
            } else {
              toast.error('Payment successful, but failed to record details.');
            }
          } catch (error) {
            console.error('Error while saving payment details', error);
          }
        },
        prefill: {
          name: 'Ashik',
          email: "john.doe@example.com",
          contact: "9999999999",
        },
        notes: {
          address: "Razorpay Corporate Office",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Error during payment initiation', error);
    }
  };

  return (
    <div className="stylish-purchase-plan-page-container">
      <h1 className="stylish-purchase-plan-page-header">
        Your plan has expired! Please choose a plan to continue your services.
      </h1>
      <div className="stylish-purchase-plan-page-plans">
        {plan?.map((plan) => (
          <div key={plan.id} className="stylish-purchase-plan-page-card">
            <div className="stylish-purchase-plan-page-card-header">{plan.plan}</div>
            <p className="stylish-purchase-plan-page-card-price">₹{plan.amount}</p>
            <button onClick={()=>handleCheckout(plan.id,plan.amount,plan.plan,plan.month_count)} className="stylish-purchase-plan-page-card-button">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PurchasePlan;
