import React, { useState, useEffect } from "react";
import { FetchNotificationAdmin } from "../../../Services/Restaurant";

const NotificationAdmin = () => {
  const [data1, setData] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  // Function to handle new notifications
  const addNotification = async () => {
    let rstId = localStorage.getItem("rst_id");
    
    try {
      const { data } = await FetchNotificationAdmin(rstId);
      setData(data);
      console.log('ok22',data);
      let unreadCount=0;
      data?.map((item)=>{
        if(item.status_admin=='No'){
          unreadCount++;
        }
      })

      if(unreadCount !== notificationCount) {
        setNotificationCount(unreadCount);
      }
    } catch (err) {
      console.error("Failed to fetch notification", err);
    }
  };

  // Simulate receiving new notifications every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      addNotification();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div
        className="notification notification-icon"
        id="notificationDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <iconify-icon icon="ci:notification"></iconify-icon>
        {
          notificationCount>0?
          <span className="notification-count">{notificationCount}</span>:''
        }
        
      </div>
      <ul
        className="dropdown-menu dropdown-menu-end"
        aria-labelledby="notificationDropdown"
      >
        <li>
          <h6 className="dropdown-header">Notifications</h6>
        </li>
        
          {
            notificationCount>0?
            data1?.map((item)=>(
              <li>
              <a className="dropdown-item" href={item.link}>
              {item.cr_date} {item.cr_time} : {item.message}
            </a>
            </li>
            )):<li className="p-2">No Notification</li>
          }        
        
        
        <li>
          <hr className="dropdown-divider" />
        </li>
        <li>
          <a className="dropdown-item text-center text-primary" href="#">
            View all
          </a>
        </li>
      </ul>
    </>
  );
};

export default NotificationAdmin;
