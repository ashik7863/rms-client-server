import React, { useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FetchAdminCount } from "../../../Services/Count";
import Loader from "../../../ShareModule/Loader";
import Popup from "./Popup";
import { FetchPlanDetailsById } from "../../../Services/Restaurant";
import { FetchCustomer } from '../../../Services/Customer';
import { exportToExcel, exportToPDF } from "../../Utils/Utils";

const AdminDashboard = () => {
  const [menuList, setMenuList] = useState([]);
  const [count, setCount] = useState();
  const navigate = useNavigate();

  const rst_id = useSelector((state) => state.user.rst_id);
  const [loading, setLoading] = useState(true);

  const fetchCount = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchAdminCount(id);
      setCount(data);
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomer = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchCustomer(id);
      setMenuList(data);
      console.log(data)
    } catch (err) {
      console.error('Failed to fetch customer', err);
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCount(rst_id);
    fetchCustomer(rst_id);
  }, []);

  const [showPopup, setShowPopup] = useState(false);
  const [rem, setRem] = useState(15);

  const fetchPlanDetails = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchPlanDetailsById(id);
      return data;
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const getPlans = async () => {
        const plans = await fetchPlanDetails(rst_id);
        console.log(plans)
        if(plans[plans?.length-1].remaining==0){
          navigate("/admin/purchase-plan");
        }

        const daysLeft = plans[plans?.length-1].remaining;
        setRem(daysLeft)
        const hasShownPopup = localStorage.getItem("uniqueHasShownPopup");
        if (daysLeft <= 7 && !hasShownPopup) {
        setShowPopup(true);
        localStorage.setItem("uniqueHasShownPopup", "true");
        }
      };
  
    getPlans();
    
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const columns = ['cr_date', 'name', 'mobile']; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(menuList, columns, 'customer.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns, menuList, 'customer.pdf');
  };


  const printTable = () => {
    // Clone the table to avoid modifying the original one
    const tableClone = document.querySelector('.table').cloneNode(true);
  
    // Remove the Action column from the cloned table
    const actionIndex = Array.from(tableClone.querySelectorAll('th')).findIndex(
      th => th.textContent === 'Action'
    );
  
    tableClone.querySelectorAll('tr').forEach(row => {
      if (actionIndex !== -1) {
        row.deleteCell(actionIndex);
      }
    });
  
    // Create a new window and write the modified content with a heading
    const newWindow = window.open('', '', 'width=800,height=600');
    newWindow.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body {
              font-family: Arial, sans-serif;
            }
            h1 {
              text-align: center;
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: auto;
            }
            th, td {
              border: 1px solid black;
              padding: 8px;
              text-align: left;
            }
          </style>
        </head>
        <body>
          <h1>Menu</h1>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);
  
    newWindow.document.close();
    newWindow.print();
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {showPopup && (
        <Popup
          message={`Your plan is expiring in ${rem} days.`}
          onClose={handleClosePopup}
        />
      )}
      <div className="row">
        <div className="nav_heading">
          <div className="col-lg-12">
            <h5>
              <iconify-icon icon="ic:outline-home"></iconify-icon> Dashboard
            </h5>
          </div>
        </div>
      </div>
      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="dashboard-right-end">
            <div className="dashboard-right-content">
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <div className="dashboard-box">
                    <div className="dashboard-box-info">
                      <span>{count?.customer}</span>
                      <h5 className="mb-0">Customer</h5>
                    </div>
                    <div className="dashboard_icon">
                      <iconify-icon
                        icon="carbon:restaurant-fine"
                        style={{ color: "white" }}
                      ></iconify-icon>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="dashboard-box dashboard-box2">
                    <div className="dashboard-box-info">
                      <span>{count?.menu_item}</span>
                      <h5 className="mb-0">Menu Items</h5>
                    </div>
                    <div className="dashboard_icon">
                      <iconify-icon
                        icon="ic:twotone-menu-book"
                        style={{ color: "white" }}
                      ></iconify-icon>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="dashboard-box dashboard-box3">
                    <div className="dashboard-box-info">
                      <span>{count?.order}</span>
                      <h5 className="mb-0">Orders</h5>
                    </div>
                    <div className="dashboard_icon">
                      <iconify-icon icon="material-symbols-light:order-approve-outline-rounded"></iconify-icon>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div class="dashboard-card" id="table-card">
                <div class="dashboard-card-heading">
                  <div className="tb-heading">
                    <h5 class="mb-0">
                      {" "}
                      <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                      Customer List
                    </h5>
                  </div>
                  <div class="dashboard-card-heading-right"></div>
                </div>

                <div className="data-searc-se">
                  <div className="opp-othe">
                    <div className="gorups-btn">
                    <Link to="" className="btns" onClick={handleExcelExport}>
                          <iconify-icon icon="uiw:file-excel"></iconify-icon>
                        </Link>

                        <Link to="" className="btns" onClick={handlePDFExport}>
                          <iconify-icon icon="formkit:filepdf"></iconify-icon>
                        </Link>
                        <Link to="" className="btns" onClick={printTable}>
                          <iconify-icon icon="cil:print"></iconify-icon>
                        </Link>
                    </div>
                  </div>
                  <div className="serac-box">
                    <div className="search">
                      <form action="">
                        <input
                          type="text"
                          placeholder="Search Here"
                          fdprocessedid="txryov"
                        />
                        <button type="submit" fdprocessedid="eeeawr">
                          <iconify-icon icon="ic:baseline-search" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="dashboard-card-info">
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>No.</th>                            
                            <th>Date</th>
                            <th>Name</th>
                            <th>Mobile</th>                             
                 
                          </tr>
                        </thead>

                        <tbody>
                          {menuList?.map((staff, index) => (
                            <tr key={staff.id}>
                              <td><span>{index + 1}</span></td>
                              <td className=""><span className="car-badge">
                              {new Date(staff.cr_date).toLocaleDateString('en-GB')}
                                </span></td>
                              <td className=""><span className="car-badge">{staff.name}</span></td>
                              <td className=""><span className="car-badge">{staff.mobile}</span></td>
                              
                              
                            </tr>
                          ))}
                        </tbody>

                      </table>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
