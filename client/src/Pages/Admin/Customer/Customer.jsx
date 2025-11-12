import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

import { FetchCustomer } from '../../../Services/Customer';
import Loader from '../../../ShareModule/Loader';
import { exportToExcel, exportToPDF } from "../../Utils/Utils";

const Customer = () => {
  const [menuList, setMenuList] = useState([]);
  const rst_id = btoa(localStorage.getItem("rst_id"));
  const [loading, setLoading] = useState(true);

  // Fetch restaurant data from API
  const fetchCustomer = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchCustomer(atob(id));
      setMenuList(data);
    } catch (err) {
      console.error('Failed to fetch customer', err);
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomer(rst_id);
  }, []);

  if (loading) {
    return (
      <Loader/>
    );
  }

  const columns = ['cr_date', 'name', 'mobile']; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(menuList, columns, 'menus.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns, menuList, 'menus.pdf');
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

  return (
    <>
    
        <div className="nav_heading">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h5 className="mb-0">
                <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon> Customer
              </h5>
            </div>            
          </div>
        </div>       

        <div className="row g-0">
          <div className="col-12 col-md-12">
            <div className="ongoing_courses_sec">
              <div className="row g-0">
                <div className="dashboard-card">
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
                            <th>Action</th>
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
                              
                              <td className="">
                                <div className="buttn_grop">
                                  <button className="action-btn" type="button">
                                    <iconify-icon icon="hugeicons:view" />
                                  </button>
                                  <button className="action-btn">
                                    <iconify-icon icon="ph:arrow-circle-right-thin" />
                                  </button>                                  
                                </div>
                              </td>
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

export default Customer;
