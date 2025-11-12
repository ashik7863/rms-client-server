import React, { useState, useEffect } from 'react';
import { FetchRestaurantById } from '../../../Services/Restaurant';
import { imgPath } from '../../../Services/ImgPath';

const MyProfileAdmin = () => {
  const[data,setData]=useState();
  const rst_id = localStorage.getItem("rst_id");

  const fetchRestaurantDetails = async (id) => {
      // setLoading(true);
      try {
        const { data } = await FetchRestaurantById(id);
        setData(data[0]);
        console.log(data);
      } catch (err) {
        console.error("Failed to fetch items", err);
      } finally {
        // setLoading(false);
      }
    };

    useEffect(()=>{
      fetchRestaurantDetails(rst_id);
    },[rst_id])
  
  return (
    <>
      <div className="profile-container p-5">
      <h2 className="profile-title mt-3">My Profile</h2>
      <form className="profile-form">
        <div className='row'>
        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="name" className="profile-label">Restaurant ID</label>
          <input
            type="text"
            id="name"
            className="profile-input form-control"
            readOnly
            value={data?.rst_id}
          />
        </div>
        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="name" className="profile-label">Name</label>
          <input
            type="text"
            id="name"
            className="profile-input form-control"
            placeholder="Enter your name"
            value={data?.owner}
          />
        </div>
        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="email" className="profile-label">Email</label>
          <input
            type="email"
            id="email"
            className="profile-input form-control"
            readOnly
            value={data?.email}
          />
        </div>
        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="mobile" className="profile-label">Mobile</label>
          <input
            type="text"
            id="mobile"
            className="profile-input form-control"
            readOnly
            value={data?.mobile}
          />
        </div>
        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="restaurant-name" className="profile-label">Restaurant Name</label>
          <input
            type="text"
            id="restaurant-name"
            className="profile-input form-control"
            placeholder="Enter restaurant name"
            value={data?.restaurant_name}
          />
        </div>

        <div className="profile-field col-md-6 mb-2">
          <label htmlFor="mobile" className="profile-label">Logo</label><br />
          <img src={data?.logo!=null?
            `${imgPath}${data?.logo}`:'../assets/images/logo.png'
            } alt="" className='img-thumbnail w-50'/>
          <input
            type="file"
            id="mobile"
            className="profile-input form-control"            
          />
        </div>

        <div className="profile-field col-md-12 mb-2">
          <label htmlFor="restaurant-name" className="profile-label">Address</label>
          <textarea value={data?.address} name="" className='form-control' id=""></textarea>
        </div>

        <div class="mt-3 text-center">
        <button type="submit" className="profile-button">Save Profile</button>
        </div>
        </div>
      </form>
    </div>
    </>
  );
};

export default MyProfileAdmin;
