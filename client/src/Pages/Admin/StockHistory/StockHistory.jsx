import React, { useState, useEffect } from "react";
import { Link,useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FetchStockHistory } from '../../../Services/Restaurant';

import { exportToExcel,exportToPDF } from "../../Utils/Utils";
import Loader from "../../../ShareModule/Loader";


const StockHistory = () => {
    const { id } = useParams();

  const [stockList, setStockList] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({
    key: "menu_id",
    direction: "ascending",
  });

  const [loading, setLoading] = useState(true);

  const fetchMenu = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchStockHistory(id);
      setStockList(data);
      setFilteredMenu(data);
      
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu(atob(id));
  }, []);


  const handleSearch = (e) => {
    const query = e.target.value.trim();
    setSearchQuery(query);
  
    if (query) {
      const filtered = stockList.filter((menu) => 
        menu.stock_date.toString().includes(query) || 
        menu.add_qty.toString().includes(query) ||
        menu.rem_qty.toString().includes(query)
      );
      setFilteredMenu(filtered);
    } else {
      setFilteredMenu(stockList);
    }
  };
  

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });

    const sortedMenu = [...filteredMenu].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === "ascending" ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === "ascending" ? 1 : -1;
      }
      return 0;
    });
    setFilteredMenu(sortedMenu);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMenu?.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredMenu?.length / itemsPerPage);


  const columns = ['item_id', 'item_name', 'stock_date','add_qty','rem_qty']; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(currentItems, columns, 'menus.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns, currentItems, 'menus.pdf');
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
    return (
      <Loader/>
    );
  }

  return (
    <>
    
        <div className="nav_heading">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h5 className="mb-0">
                <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
                Stock History
              </h5>
            </div>
            <div className="col-lg-6">
              <div className="btn_sec txt_right">
                <Link
                  className="btnn"
                  to={"/admin/stock-mgmt"}
                >
                  Back
                </Link>
              </div>
            </div>
          </div>
        </div>


        <div className="row g-0">
          <div className="col-12 col-md-12">
            <div className="ongoing_courses_sec">
              <div className="row g-0">
                <div className="dashboard-card" id="table-card">
                  <div className="dashboard-card-heading">
                    <div className="tb-heading">
                      <h5 className="mb-0">
                        <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                        {currentItems[0]?.item_name}
                      </h5>
                    </div>
                    <div className="dashboard-card-heading-right"></div>
                  </div>
                  <div style={{ maxHeight: "75vh", overflowY: "scroll" }}>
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
                            value={searchQuery}
                            onChange={handleSearch}
                          />
                          <button type="submit">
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
                            <th onClick={() => handleSort("menu_id")}>
                              Stock Date
                              <iconify-icon
                                icon={
                                  sortConfig.key === "menu_id"
                                    ? sortConfig.direction === "ascending"
                                      ? "ic:baseline-arrow-upward"
                                      : "ic:baseline-arrow-downward"
                                    : "ic:baseline-swap-horiz"
                                }
                                className="sort-icon"
                              />
                            </th>
                            
                            <th>
                                Add Quantity
                            </th>
                            <th>
                                Remaining Quantity
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {currentItems?.map((restaurant, index) => (
                            <tr key={restaurant.id}>
                              <td>
                                <span>{indexOfFirstItem + index + 1}</span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {restaurant.stock_date}
                                </span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {restaurant.add_qty}
                                </span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {restaurant.rem_qty}
                                </span>
                              </td>

                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>


                    {/* Pagination */}
                    {/* Pagination */}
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

                      <button className={`page-link active`}>
                        {currentPage}
                      </button>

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
                          setCurrentPage((prev) =>
                            Math.min(prev + 1, totalPages)
                          )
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
          </div>
        </div>
      
    </>
  );
};

export default StockHistory;
