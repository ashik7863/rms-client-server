import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CancelOrderByIdAdmin,
  FetchOrderRestaurant,
} from "../../../Services/Order";
import Loader from "../../../ShareModule/Loader";
import { exportToExcel, exportToPDF } from "../../Utils/Utils";
import OrderModal from "./OrderModal";
import { imgPath } from "../../../Services/ImgPath";
import PrintBill from "../../../Services/PrintBill";
import { FetchRestaurantById } from "../../../Services/Restaurant";
import { toast } from "react-toastify";

const OrderList = () => {
  const [restaurant, setRestaurant] = useState([]);

  const [menuList, setMenuList] = useState([]);
  const [filteredMenuList, setFilteredMenuList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [totalAmount, setTotalAmount] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); 

  const[showModalCancel,setShowModalCancel]=useState(false);
  const[cancelOrderId,setCancelOrderId]=useState(null);

  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [itemsPerPage] = useState(10); // Items per page

  const rst_id = localStorage.getItem("rst_id");

  const fetchOrder = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchOrderRestaurant(id);
      setMenuList(data);
      setFilteredMenuList(data); // Initialize filtered list
    } catch (err) {
      console.error("Failed to fetch order", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurantDetails = async (id) => {
    try {
      const { data } = await FetchRestaurantById(id);
      setRestaurant(data[0]);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };
  const cancelOrder = async (id) => {
    try {
      id=btoa(id);
      const data = await CancelOrderByIdAdmin(id);

      if (data?.status == 200) {
        toast.success(data?.msg);  
        fetchOrder(rst_id);   
        setShowModalCancel(false);   
      } else {
        toast.error('Order Cannot Be Cancel...!!');        
      }
    } catch (err) {
      console.error("Failed to cancel order", err);
    }
  };

  useEffect(() => {
    fetchOrder(rst_id);
    fetchRestaurantDetails(rst_id);
  }, []);

  // Filtered data based on search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    const filteredData = menuList.filter(
      (item) =>
        item.order_id.toLowerCase().includes(query.toLowerCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.mobile.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredMenuList(filteredData);
    setCurrentPage(1); // Reset to the first page whenever a search is made
  };

  // Paginate Data: Get the current page's items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMenuList?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Total Pages
  const totalPages = Math.ceil(filteredMenuList?.length / itemsPerPage);

  const handleShowDetails = (item, total) => {
    setTotalAmount(total);
    setSelectedItem(JSON.parse(item));
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setTotalAmount(null);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <Loader />;
  }

  const columns = ["cr_date", "order_id", "name", "cart_items", "total_amount"]; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(filteredMenuList, columns, "orderlist.xlsx");
  };

  const handlePDFExport = () => {
    exportToPDF(columns, filteredMenuList, "orderlist.pdf");
  };

  const printTable = () => {
    const tableClone = document.querySelector(".table").cloneNode(true);
    const actionIndex = Array.from(tableClone.querySelectorAll("th")).findIndex(
      (th) => th.textContent === "Action"
    );

    tableClone.querySelectorAll("tr").forEach((row) => {
      if (actionIndex !== -1) {
        row.deleteCell(actionIndex);
      }
    });

    const newWindow = window.open("", "", "width=800,height=600");
    newWindow.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body { font-family: Arial, sans-serif; }
            h1 { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin: auto; }
            th, td { border: 1px solid black; padding: 8px; text-align: left; }
          </style>
        </head>
        <body>
          <h1>Order List</h1>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);

    newWindow.document.close();
    newWindow.print();
  };

  const printBill = (order, restaurant) => {
    PrintBill(order, restaurant);
  };

  const cancelOrderSet=(id)=>{
    setCancelOrderId(id);
    setShowModalCancel(true);    
  }

  return (
    <>
      <div className="nav_heading">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h5 className="mb-0">
              <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
              Order List
            </h5>
          </div>
          <div className="col-lg-6">
            <div className="btn_sec txt_right">
              <button
                type="button"
                className="btnn"
                onClick={() => setModalVisible(true)}
              >
                Add Order
              </button>
            </div>
          </div>
        </div>
      </div>

      <OrderModal
        fetchOrder={fetchOrder}
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
      />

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
                      <form onSubmit={(e) => e.preventDefault()}>
                        <input
                          type="text"
                          placeholder="Search by Order ID, Customer, or Mobile"
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)} // Update search query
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
                          <th>Date</th>
                          <th>Order ID</th>
                          <th>Table ID</th>
                          <th>Customer</th>
                          <th>Mobile</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems?.map((order, index) => (
                          <tr key={order.id}>
                            <td>{index + 1}</td>
                            <td>
                              {
                                new Date(order.cr_date)
                                  .toISOString()
                                  .split("T")[0]
                              }{" "}
                              {order.cr_time}
                            </td>
                            <td>{order.order_id}</td>
                            <td>{order.tbl_id || "NA"}</td>
                            <td>{order.name || "NA"}</td>
                            <td>{order.mobile || "NA"}</td>
                            <td>₹ {order.total_amount || "NA"}</td>
                            <td>
                              <span
                                className={`status bg-${
                                  order.status === "Pending"
                                    ? "danger"
                                    : "success"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td>
                              <div className="buttn_grop">
                             
                                {order.status == "Pending" ? (
                                  <button
                                    className="action-btn"
                                    onClick={() => cancelOrderSet(order.id)}
                                  >
                                    <iconify-icon icon="cil:x"></iconify-icon>

                                  </button>
                                ) : (
                                  ""
                                )}
                                <button
                                  className="action-btn"
                                  onClick={() => printBill(order, restaurant)}
                                >
                                  <iconify-icon icon="cil:print"></iconify-icon>
                                </button>

                                <button
                                  className="action-btn"
                                  type="button"
                                  onClick={() =>
                                    handleShowDetails(
                                      order.cart_items,
                                      order.total_amount
                                    )
                                  }
                                >
                                  <iconify-icon icon="hugeicons:view"></iconify-icon>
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

     
        <div
          className={`modal fade ${showModalCancel ? "show d-block" : "d-none"}`}
          tabIndex="-1"
          role="dialog"
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmation</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModalCancel(false)}
                ></button>
              </div>
              <div className="modal-body cancel-order">
                <p>Are you sure wants to cancel this order?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={() => cancelOrder(cancelOrderId)}
                >
                  Yes, Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => setShowModalCancel(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>


      {/* Modal Component */}
      {isModalOpen && selectedItem && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Order Items</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="container">
                  <div className="row g-4">
                    {selectedItem.map((item) => (
                      <div key={item.id} className="col-md-4">
                        <div className="card custom-card">
                          <div className="text-center p-2">
                            <img
                              src={
                                item.image != ""
                                  ? `${imgPath}${item.image}`
                                  : "../assets/images/no-image.png"
                              }
                              alt={item.name}
                              className="custom-img"
                              style={{ height: "100px" }}
                            />
                          </div>
                          <div className="card-body">
                            <h6 className="card-title">{item.name}</h6>

                            <p>
                              <strong>Menu:</strong> {item.menu_name || "N/A"}
                            </p>
                            <p>
                              <strong>Price:</strong> ₹ {item.price}
                            </p>
                            <p>
                              <strong>Quantity:</strong> {item.quantity}
                            </p>
                            <p>
                              <strong>Amount:</strong> ₹{" "}
                              {item.quantity * item.price}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <strong>Total Amount:</strong> ₹ {totalAmount}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderList;
