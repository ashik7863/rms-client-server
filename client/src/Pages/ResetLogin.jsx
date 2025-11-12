import React, { useState, useEffect } from "react";
import { FetchRestaurantById,ResetRestaurantLogin } from "../Services/Restaurant";
import { useParams } from "react-router-dom";

const ResetLogin = () => {
  const [restaurant, setRestaurant] = useState(null);
  let { id } = useParams();
  id = atob(id);
  console.log(id);
  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setRestaurant(data[0]?.login_reset);
      if(data[0]?.login_reset=='Yes'){
        await ResetRestaurantLogin({id});
      }
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };
  useEffect(() => {
    fetchRestaurantDetails(id);
  }, []);
  return (
    <div
      style={{
        height: "90vh",
        display: "flex",
        flexDirection:'column',
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {restaurant == "Yes" ? (
        <h2 className="alert alert-success text-center">
          Your Login Status is Reseted Successfully....!!
        </h2>
      ) : (
        <h2 className="alert alert-danger text-center">
          Your Login Status is Not Reseted....!!
        </h2>
      )}
      <div>
      <a href="/admin/login" className="btn btn-primary">Login Now</a>
      </div>
      
    </div>
  );
};

export default ResetLogin;
