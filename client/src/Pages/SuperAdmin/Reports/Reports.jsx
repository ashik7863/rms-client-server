import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FetchAllRestaurantReport } from "../../../Services/Reports";
import { exportToExcel, exportToPDF } from "../../Utils/Utils";

import Loader from "../../../ShareModule/Loader";

const Reports = () => {
  const [reportList, setReportList] = useState([]);
  const [loading, setLoading] = useState(false);

const [filteredReportList, setFilteredReportList] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1); // Track current page
    const [itemsPerPage] = useState(10); // Items per page

  const fetchRestaurantsReport = async () => {
    setLoading(true);
    try {
      const { data } = await FetchAllRestaurantReport();
      setReportList(data);
      setFilteredReportList(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurantsReport();
  }, []);

  const printRow = (restaurant) => {
    // Create a new window and write the content of the selected row with a heading
    const newWindow = window.open("", "", "width=800,height=600");

    newWindow.document.write(`
      <html>
        <head>
          <title>Print Row</title>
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
              border: 1px solid #333;
              padding: 8px;
              text-align: left;
            }
            th {
              background-color: #f4f4f4;
            }
          </style>
        </head>
        <body>
          <h1>Menu</h1>
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Restaurant</th>
                <th>Creation Date</th>
                <th>Customer</th>
                <th>Table Book</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>${restaurant.restaurant_name}</td>
                <td>${restaurant.cr_date}</td>
                <td>${restaurant.customer}</td>
                <td>${restaurant.total_booking}</td>
                <td>₹ ${restaurant.total_amount}</td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>
    `);

    newWindow.document.close();

    // Wait for the content to load in the new window before printing
    newWindow.onload = () => {
      newWindow.print();
      newWindow.close();
    };
  };

  // Define the columns you want to include in the export
  const columns = [
    "restaurant_name",
    "cr_date",
    "customer",
    "total_booking",
    "total_amount",
  ];

  const handleExportToExcel = (restaurant) => {
    exportToExcel(
      [restaurant],
      columns,
      `Restaurant_${restaurant.restaurant_name}.xlsx`
    );
  };

  const handleExportToPDF = (restaurant) => {
    exportToPDF(
      columns,
      [restaurant],
      `Restaurant_${restaurant.restaurant_name}.pdf`
    );
  };

  if (loading) {
    return <Loader />;
  }

  // Filtered data based on search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    const filteredData = reportList.filter(
      (item) =>
      item.cr_date.toLowerCase().includes(query.toLowerCase()) ||
        String(item.total_amount).toLowerCase().includes(query.toLowerCase()) ||
        String(item.restaurant_name).toLowerCase().includes(query.toLowerCase())
    );
    setFilteredReportList(filteredData);
    setCurrentPage(1); // Reset to the first page whenever a search is made
  };

  // Paginate Data: Get the current page's items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredReportList.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Total Pages
  const totalPages = Math.ceil(filteredReportList.length / itemsPerPage);

  return (
    <>
      <div className="nav_heading">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h5 className="mb-0">
              <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
              Reports
            </h5>
          </div>
        </div>
      </div>

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div className="dashboard-card" id="table-card" style={{ maxHeight: "75vh", overflowY: "scroll" }}>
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
                      <Link to="" className="btns">
                        <iconify-icon icon="uiw:file-excel"></iconify-icon>
                      </Link>
                      {/* <Link to="" className="btns">
                          <iconify-icon icon="uil:file-alt"></iconify-icon>
                        </Link> */}
                      <Link to="" className="btns">
                        <iconify-icon icon="formkit:filepdf"></iconify-icon>
                      </Link>
                      <Link to="" className="btns">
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
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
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
                          <th>Restaurant</th>
                          <th>Creation Date</th>
                          <th>Customer</th>
                          <th>Table Book</th>
                          <th style={{ minWidth: "100px" }}>Amount</th>
                          <th style={{ minWidth: "100px" }}>Action</th>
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
                                {restaurant.restaurant_name}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.cr_date}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.customer}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                {restaurant.total_booking}
                              </span>
                            </td>
                            <td className="">
                              <span className="car-badge">
                                ₹ {restaurant.total_amount}
                              </span>
                            </td>
                            <td className="text-center">
                              <div className="buttn_grop">
                                <button
                                  className="action-btn"
                                  type="button"
                                  onClick={() => printRow(restaurant)}
                                >
                                  <iconify-icon icon="material-symbols:print" />
                                </button>
                                <button
                                  className="action-btn"
                                  type="button"
                                  onClick={() =>
                                    handleExportToExcel(restaurant)
                                  }
                                >
                                  <iconify-icon icon="mdi:file-excel" />
                                </button>
                                <button
                                  className="action-btn"
                                  type="button"
                                  onClick={() => handleExportToPDF(restaurant)}
                                >
                                  <iconify-icon icon="mdi:file-pdf" />
                                </button>
                              </div>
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
    </>
  );
};

export default Reports;
