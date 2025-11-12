import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { FetchRestaurant } from "../../../Services/Restaurant";
import { exportToExcel, exportToPDF } from "../../Utils/Utils";
import { FetchSuperAdminCount } from "../../../Services/Count";

const DashboardSuper = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [count, setCount] = useState();

  console.log('first')

    const [filteredRestaurantList, setFilteredRestaurantList] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1); // Track current page
    const [itemsPerPage] = useState(10); // Items per page

  // Fetch restaurant data from API
  const fetchRestaurants = async () => {
    try {
      const { data } = await FetchRestaurant();
      setRestaurantList(data);
      setFilteredRestaurantList(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };
  const fetchCount = async () => {
    try {
      const { data } = await FetchSuperAdminCount();
      setCount(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };

  useEffect(() => {
    fetchRestaurants();
    fetchCount();
  }, []);
  const columns = ["rst_id", "owner", "mobile", "restaurant_name", "address"];
  const handleExcelExport = () => {
    exportToExcel(restaurantList, columns, "restaurants.xlsx");
  };
  const handlePDFExport = () => {
    exportToPDF(columns, restaurantList, "restaurants.pdf");
  };

  const printTable = () => {
    // Clone the table to avoid modifying the original one
    const tableClone = document.querySelector(".table").cloneNode(true);

    // Remove the Action column from the cloned table
    const actionIndex = Array.from(tableClone.querySelectorAll("th")).findIndex(
      (th) => th.textContent === "Action"
    );

    tableClone.querySelectorAll("tr").forEach((row) => {
      if (actionIndex !== -1) {
        row.deleteCell(actionIndex);
      }
    });

    // Create a new window and write the modified content with a heading
    const newWindow = window.open("", "", "width=800,height=600");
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

  // Filtered data based on search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    const filteredData = restaurantList.filter(
      (item) =>
        item.owner.toLowerCase().includes(query.toLowerCase()) ||
        item.mobile.toLowerCase().includes(query.toLowerCase()) ||
        item.restaurant_name.toLowerCase().includes(query.toLowerCase()) ||
        item.address.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRestaurantList(filteredData);
    setCurrentPage(1); // Reset to the first page whenever a search is made
  };

  // Paginate Data: Get the current page's items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRestaurantList.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Total Pages
  const totalPages = Math.ceil(filteredRestaurantList.length / itemsPerPage);

  return (
    <>
      <div className="row">
        <div className="nav_heading">
          <div className="col-lg-12">
            <h5>
              <iconify-icon icon="ic:outline-home"></iconify-icon> dashboard{" "}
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
                      <span>{count?.restaurant}</span>
                      <h5 className="mb-0">Restaurants</h5>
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
                      <h5 className="mb-0">Menu</h5>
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
                      <h5 className="mb-0">orders</h5>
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
              <div
                className="dashboard-card"
                id="table-card"
                style={{ maxHeight: "70vh", overflowY: "scroll" }}
              >
                <div className="dashboard-card-heading">
                  <div className="tb-heading">
                    <h5 className="mb-0">
                      <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                      Restaurants List
                    </h5>
                  </div>
                </div>
                <div className="data-searc-se">
                  <div className="opp-othe">
                    <div className="gorups-btn">
                      <Link to="" className="btns" onClick={handleExcelExport}>
                        <iconify-icon icon="uiw:file-excel"></iconify-icon>
                      </Link>
                      {/* <Link to="" className="btns">
                          <iconify-icon icon="uil:file-alt"></iconify-icon>
                        </Link> */}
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
                          <th>Owner</th>
                          <th>Mobile</th>
                          <th>Restaurant</th>
                          <th style={{ minWidth: "200px" }}>Address</th>
                          <th>Creation Date</th>
                          <th style={{ minWidth: "100px" }}>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {currentItems?.map((restaurant, index) => (
                          <tr key={restaurant.id}>
                            <td>
                              <span>{index + 1}</span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.owner}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.mobile}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.restaurant_name}
                              </span>
                            </td>
                            <td>
                              <span>{restaurant.address}</span>
                            </td>
                            <td>
                              <span>{restaurant.cr_date}</span>
                            </td>
                            <td className="">
                              <span
                                className={`status bg-${
                                  restaurant.status === "Active"
                                    ? "success"
                                    : "danger"
                                }`}
                              >
                                {restaurant.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pagination">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className={`page-link ${
                      currentPage === 1 ? "disabled" : ""
                    }`}
                  >
                    <iconify-icon icon="mdi:chevron-left" />
                  </button>

                  {/* Show current page and next page */}
                  {currentPage > 1 && (
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="page-link"
                    >
                      {currentPage - 1}
                    </button>
                  )}

                  <button className={`page-link active`}>{currentPage}</button>

                  {currentPage < totalPages && (
                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="page-link"
                    >
                      {currentPage + 1}
                    </button>
                  )}

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className={`page-link ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <iconify-icon icon="mdi:chevron-right" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 
            <div className="row g-0">
                <div className="col-12 col-md-3">
                    <div className="dashboard-right-left">
                        <div className="dashboard-right-left-heading">
                            <h5 className="mb-1">Your Transaction</h5>
                        </div>

                        <div className="dashboard-card">
                            <div className="dashboard-card-header">
                                <span>expenses</span>
                                <div className="badgee">today</div>
                            </div>

                            <div className="dashboard-card-info">
                                <div className="income-abs income-abs-success">
                                    <span>-1.5%</span>
                                </div>
                                <h4 className="mb-1">$ 5660.00</h4>
                                <p>Compared to $9940 yesterday</p>
                            </div>

                            <div className="dashboard-card-footer">
                                <span>Last week Income</span>
                                <div className="amount">$25658.00</div>
                            </div>
                        </div>

                        <div className="dashboard-card">
                            <div className="dashboard-card-header">
                                <span>Hire vs Cancel</span>
                                <div className="badgee">today</div>
                            </div>

                            <div className="dashboard-card-info">
                                <div className="income-abs income-abs-danger">
                                    <span>-1.5%</span>
                                </div>
                                <h4 className="mb-1">$ 5660.00</h4>
                                <p>Compared to $9940 yesterday</p>
                            </div>

                            <div className="dashboard-card-footer">
                                <span>Last week Income</span>
                                <div className="amount">$25658.00</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-9 col-12">
                    <div className="upcoming_seminer_sec">
                        <div className="row">
                            <div className="col-12">
                                <div className="dashboard-right-heading">
                                    <div className="dashboard-right-left-heading">
                                        <h5 className="mb-1">Past Seminer</h5>
                                    </div>
                                </div>
                            </div>
                            <div className="dashboard_right_content">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="dashboard-card mb-0 border_sty">
                                            <div className="dashboard-card-header">
                                                <span>
                                                    <img src="assets/imgs/html-img.jpg" alt="" />
                                                </span>
                                                <div className="badgee">
                                                    <h6>HTML, CSS</h6>
                                                    <p className="mb-0">
                                                        Module User Experience Research (UX Research)
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="dashboard-card-info">
                                                <div className="progress">
                                                    <div className="progress-bar bg_info" role="progressbar" style={{ width: '50%' }} aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                                                </div>
                                                <p>You've learned 4 models from 14</p>
                                            </div>

                                            <div className="dashboard-card-footer">
                                                <a href="" className="btn-grad">Continue to Study</a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="dashboard-card mb-0 border_sty">
                                            <div className="dashboard-card-header">
                                                <span>
                                                    <img src="assets/imgs/ux-img.jpg" alt="" />
                                                </span>
                                                <div className="badgee">
                                                    <h6>UX/UI Interface Design</h6>
                                                    <p className="mb-0">
                                                        Module User Experience Research (UX Research)
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="dashboard-card-info">
                                                <div className="progress">
                                                    <div className="progress-bar bg_info" role="progressbar" style={{ width: '50%' }} aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                                                </div>
                                                <p>You've learned 4 models from 14</p>
                                            </div>

                                            <div className="dashboard-card-footer">
                                                <a href="" className="btn-grad">Continue to Study</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
    </>
  );
};

export default DashboardSuper;
