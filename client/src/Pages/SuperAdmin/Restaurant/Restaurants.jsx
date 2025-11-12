import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import RestaurantModal from "./RestaurantModal"; // Adjust the import path as needed
import {
  FetchRestaurant,
  DeleteRestaurant,
  EditRestaurant,
  ResetRestaurantLoginMail,
} from "../../../Services/Restaurant"; // Add delete API service
import DeleteComponent from "../../DeleteComponent";
import { toast } from "react-toastify";
import EditRestaurantModal from "./EditRestaurantModal";
import Loader from "../../../ShareModule/Loader";
import RestaurantDetails from "./RestaurantDetails";
import { exportToExcel, exportToPDF } from "../../Utils/Utils";

const Restaurants = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading1, setLoading1] = useState(false);

  const [reset, setReset] = useState(false);
  const [resetdata, setResetData] = useState();

  const [filteredRestaurantList, setFilteredRestaurantList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [itemsPerPage] = useState(10); // Items per page

  // Fetch restaurant data from API
  const fetchRestaurants = async () => {
    setLoading1(true);
    try {
      const { data } = await FetchRestaurant();
      setRestaurantList(data);
      setFilteredRestaurantList(data);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    } finally {
      setLoading1(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  // Handle restaurant deletion

  const handleDelete = async (restaurantId) => {
    try {
      const response = await DeleteRestaurant(restaurantId);
      if (response.status === 200) {
        toast.success(response.message || "Restaurant deleted successfully");
        fetchRestaurants(); // Refresh restaurant list
        return { status: response.status, message: response.message }; // Return response
      } else {
        toast.error(response.message || "Failed to delete restaurant");
        return { status: response.status, message: response.message }; // Return response
      }
    } catch (error) {
      toast.error("Failed to delete restaurant");
      return { status: 500, message: "Failed to delete restaurant" }; // Return error response
    }
  };

  // Handle modal close
  const handleCloseModal = () => {
    setModalVisible(false);
    fetchRestaurants();
  };
  const [viewModal, setViewModal] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [loading, setLoading] = useState(false);

  const openEditModal = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setIsEditModalVisible(true);
  };

  const [isPlanModalVisible, setIsPlanModalVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const openPlanModal = async (dt) => {
    setSelectedPlan(dt);
    setIsPlanModalVisible(true);
  };
  const closeModal = () => setIsPlanModalVisible(false);

  // Function to save changes made in the modal
  const handleSaveChanges = async (updatedRestaurant) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("id", updatedRestaurant.id);
      formData.append("owner", updatedRestaurant.owner);
      formData.append("email", updatedRestaurant.email);
      formData.append("mobile", updatedRestaurant.mobile);
      formData.append("password", updatedRestaurant.password);
      formData.append("restaurant_name", updatedRestaurant.restaurant_name);
      formData.append("address", updatedRestaurant.address);
      formData.append("status", updatedRestaurant.status);

      if (updatedRestaurant.logo) {
        formData.append("logo", updatedRestaurant.logo); // Single file
      }

      // Validate documents
      if (updatedRestaurant.documents) {
        for (const doc of updatedRestaurant.documents) {
          if (!doc.name.endsWith(".pdf") && doc.type !== "application/pdf") {
            toast.error("All documents should be in PDF format.");
            setLoading(false); // Stop loading
            return; // Stop function execution
          }
          formData.append("documents", doc); // Append valid document
        }
      }

      let res = await EditRestaurant(formData);

      if (res.status === 500 || res.status === 404) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);
        setIsEditModalVisible(false);
        fetchRestaurants();
      }
    } catch (err) {
      toast.error("Failed to edit restaurant");
    } finally {
      setLoading(false);
    }
  };

  const [restaurantViewDetails, setRestaurantViewDetails] = useState();
  const openViewModal = (restaurant) => {
    setRestaurantViewDetails(restaurant);
    setViewModal(true);
  };

  if (loading1) {
    return <Loader />;
  }
  const calculateRemainingDays = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? diff : "Expired";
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

  const columns = [
    "rst_id",
    "owner",
    "email",
    "mobile",
    "restaurant_name",
    "address",
    "status",
    "cr_date",
  ]; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(filteredRestaurantList, columns, "restaurantlist.xlsx");
  };

  const handlePDFExport = () => {
    exportToPDF(columns, filteredRestaurantList, "restaurantlist.pdf");
  };
  const printTable = () => {
    const tableClone = document.querySelector(".table").cloneNode(true);
    const actionIndex = Array.from(tableClone.querySelectorAll("th")).findIndex(
      (th) => th.textContent === "Action"
    );
    const actionIndex2 = Array.from(tableClone.querySelectorAll("th")).findIndex(
      (th) => th.textContent === "Plan Details"
    );
  
    tableClone.querySelectorAll("tr").forEach((row) => {
      if (actionIndex !== -1) {
        row.deleteCell(actionIndex);
        row.deleteCell(actionIndex2);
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
            table { width: 100%; border-collapse: collapse; margin: auto; table-layout: fixed; }
            th, td { 
              border: 1px solid black; 
              padding: 8px; 
              text-align: left; 
              line-height: 1.5; 
              height: 40px;
              word-wrap: break-word; 
              white-space: normal;
            }
            th {
              text-align: left; /* Align header text to the left */
              word-wrap: break-word; 
              white-space: normal;
            }
            td {
              word-wrap: break-word;
              white-space: normal;
              overflow: hidden; /* Ensure overflow is hidden */
              text-overflow: ellipsis; /* Truncate long text with ellipsis */
            }
            td.address {
              max-width: 200px; /* Set a max-width for address column */
              white-space: normal; /* Ensure wrapping within the cell */
              overflow: hidden; 
              text-overflow: ellipsis; /* Truncate the address text with ellipsis if needed */
            }
          </style>
        </head>
        <body>
          <h1>Restaurant List</h1>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);
  
    newWindow.document.close();
    newWindow.print();
  };
  
  const openResetModal=(flag,id,email)=>{
    if(flag){
      setReset(true);
      setResetData({id,email});
    }else{
      setReset(false);
    setResetData('');
    }
  }
  const handleConfirmReset=async(data)=>{
    try {
      const response = await ResetRestaurantLoginMail(data);
      console.log(response)
      if (response.status == 200) {
        toast.success(response.msg);
        openResetModal(false,'','');
      } else {
        toast.error(response.msg);
      }
    } catch (error) {
      toast.error("Failed to reset restaurant");
      return { status: 500, message: "Failed to reset restaurant" }; // Return error response
    }
  }

  return (
    <>
      <div className="nav_heading">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h5 className="mb-0">
              <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
              Restaurants
            </h5>
          </div>
          <div className="col-lg-6">
            <div className="btn_sec txt_right">
              <button
                type="button"
                className="btnn"
                onClick={() => setModalVisible(true)}
              >
                Add New Restaurant
              </button>
            </div>
          </div>
        </div>
      </div>

      <RestaurantModal isVisible={modalVisible} onClose={handleCloseModal} />

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div
                className="dashboard-card"
                id="table-card"
                style={{ maxHeight: "75vh", overflowY: "scroll" }}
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
                          <th>Owner</th>
                          <th>Mobile</th>
                          <th>Restaurant</th>
                          <th style={{ minWidth: "200px" }}>Address</th>
                          <th>Creation Date</th>

                          <th style={{ minWidth: "100px" }}>Status</th>
                          <th>Plan Details</th>
                          <th style={{ minWidth: "130px" }}>Action</th>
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
                            <td className="tbl-plandetails">
                              <button
                                className="btn btn-info"
                                onClick={() =>
                                  openPlanModal(restaurant.plan_details)
                                }
                              >
                                View
                              </button>
                            </td>
                            <td className="">
                              <div className="buttn_grop">
                                <button
                                  className="action-btn"
                                  onClick={() => openViewModal(restaurant)}
                                >
                                  <iconify-icon
                                    icon="ic:baseline-info"
                                    style={{
                                      fontSize: "24px",
                                      color: "#0d6efd",
                                    }}
                                  />
                                </button>
                                {restaurantViewDetails && (
                                  <RestaurantDetails
                                    isVisible={viewModal}
                                    onClose={() => setViewModal(false)}
                                    initialData={restaurantViewDetails}
                                  />
                                )}
                                <button
                                  className="action-btn"
                                  onClick={() => openEditModal(restaurant)}
                                >
                                  <iconify-icon icon="ic:baseline-key" />
                                </button>

                                <button
                                  className="action-btn"
                                  onClick={() => openResetModal(true,restaurant.rst_id,restaurant.email)}
                                >
                                  <iconify-icon icon="mdi:lock-reset" />
                                </button>

                                <EditRestaurantModal
                                  isVisible={isEditModalVisible}
                                  onClose={() => setIsEditModalVisible(false)}
                                  initialData={selectedRestaurant}
                                  onSave={handleSaveChanges}
                                  loading={loading}
                                  setLoading={setLoading}
                                />

                                <DeleteComponent
                                  entityName={restaurant.restaurant_name}
                                  onDelete={() =>
                                    handleDelete(restaurant.rst_id)
                                  }
                                />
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

      {reset && (
        <div
          className={`modal fade ${reset ? "show d-block" : "d-none"}`}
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
                  onClick={() => openResetModal(false,'','')}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure wants to reset login status?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={() => handleConfirmReset(resetdata)}
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => openResetModal(false,'','')}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Structure */}
      <div
        className={`modal fade ${isPlanModalVisible ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
      >
        <div
          className="modal-dialog modal-lg modal-dialog-centered"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Plan Details</h5>
              <button
                type="button"
                className="btn-close"
                onClick={closeModal}
              ></button>
            </div>
            <div className="modal-body">
              {selectedPlan?.length > 0 ? (
                <table className="table table-bordered table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Plan Name</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Remaining</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedPlan.map((plan, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{plan.plan_name}</td>
                        <td>{plan.amount}</td>
                        <td>{plan.status}</td>
                        <td>{plan.start_date}</td>
                        <td>{plan.end_date}</td>
                        <td>
                          {calculateRemainingDays(plan.end_date)}{" "}
                          {calculateRemainingDays(plan.end_date) != "Expired"
                            ? "Days"
                            : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No plans available.</p>
              )}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Restaurants;
