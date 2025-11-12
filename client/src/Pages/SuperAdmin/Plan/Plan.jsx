import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PlanModal from "./PlanModal";
import { DeletePlan, FetchAllPlan, UpdatePlan } from "../../../Services/Plan";
import DeleteComponent from "../../DeleteComponent";
import { toast } from "react-toastify";
import { exportToExcel,exportToPDF } from "../../Utils/Utils";
import Loader from "../../../ShareModule/Loader";
import EditPlanModal from "./EditPlanModal";

const Plan = () => {
  const [menuList, setMenuList] = useState([]);
  
  const [modalVisible, setModalVisible] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadingEdit, setLoadingEdit] = useState(false);

    const [filteredPlanList, setFilteredPlanList] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1); // Track current page
    const [itemsPerPage] = useState(10); // Items per page

  const fetchplan = async () => {
    setLoading(true);
    try {
      const { data } = await FetchAllPlan();
      setMenuList(data);
      setFilteredPlanList(data);
      console.log(data);      
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchplan();
  }, []);

  const handleCloseModal = () => {
    setModalVisible(false);
    fetchplan();
  };

  const columns = ['plan_id', 'plan', 'amount','month_count']; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(menuList, columns, 'plan.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns, menuList, 'plan.pdf');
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

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const openEditModal = (plan) => {
    setSelectedPlan(plan);
    setIsEditModalVisible(true);
  };
  const handleSaveChanges = async(updatedPlan) => {
    setLoadingEdit(true);
    try {
      let res = await UpdatePlan(updatedPlan);
     
      if (res.status === 500 || res.status==404) {
        toast.error(res.msg);
      } else {
        toast.success(res.msg);
        fetchplan();       
      }

    } catch (err) {
      toast.error('Failed to edit plan');
    } finally {
      setLoadingEdit(false);
    }
  };

  const handleDelete = async (planId) => {
    try {
      
      const response = await DeletePlan(planId);
      if (response.status === 200) {
        toast.success(response.msg || 'Plan deleted successfully');
        fetchplan(); // Refresh restaurant list
        return { status: response.status, message: response.msg }; // Return response
      } else {
        console.log(response)
        toast.error(response.msg || 'Failed to delete plan');
        return { status: response.status, message: response.msg }; // Return response
      }
    } catch (error) {
      toast.error('Failed to delete plan');
      return { status: 500, msg: 'Failed to delete plan' }; // Return error response
    }
  };
  
  if (loading) {
    return (
      <Loader/>
    );
  }

  // Filtered data based on search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    const filteredData = menuList.filter(
      (item) =>
        item.plan_id.toLowerCase().includes(query.toLowerCase()) ||
        item.plan.toLowerCase().includes(query.toLowerCase()) ||
        String(item.amount).toLowerCase().includes(query.toLowerCase())
    );
    setFilteredPlanList(filteredData);
    setCurrentPage(1); // Reset to the first page whenever a search is made
  };

  // Paginate Data: Get the current page's items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPlanList.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Total Pages
  const totalPages = Math.ceil(filteredPlanList.length / itemsPerPage);

  return (
    <>
    
        <div className="nav_heading">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h5 className="mb-0">
                <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
                Menu
              </h5>
            </div>
            <div className="col-lg-6">
              <div className="btn_sec txt_right">
                <button
                  type="button"
                  className="btnn"
                  onClick={() => setModalVisible(true)}
                >
                  Add New Plan
                </button>
              </div>
            </div>
          </div>
        </div>

        <PlanModal isVisible={modalVisible} onClose={handleCloseModal} />

        <div className="row g-0">
          <div className="col-12 col-md-12">
            <div className="ongoing_courses_sec">
              <div className="row g-0">
                <div className="dashboard-card" id="table-card">
                  <div className="dashboard-card-heading">
                    <div className="tb-heading">
                      <h5 className="mb-0">
                        <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                        Plan List
                      </h5>
                    </div>
                    <div className="dashboard-card-heading-right"></div>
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
                            value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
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
                            <th>
                              Plan ID                              
                            </th>
                            <th>
                              Plan                              
                            </th>
                            <th style={{minWidth:'200px'}}>Amount</th>
                            <th style={{minWidth:'130px'}}>Action</th>
                          </tr>
                        </thead>

                        <tbody>
                          {currentItems?.map((plan, index) => (
                            <tr key={plan.id}>
                              <td>
                                <span>{index + 1}</span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {plan.plan_id}
                                </span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {plan.plan}
                                </span>
                              </td>
                              <td className="">
                                <span className="car-badge">
                                  {plan.amount}
                                </span>
                              </td>

                              <td className="">
                                <div className="buttn_grop">
                                <button 
                                  className="action-btn"
                                  onClick={() =>
                                    openEditModal(plan)
                                  }
                                  >
                                    <iconify-icon icon="ic:baseline-key" />
                                  </button>

                                  <EditPlanModal
                                    isVisible={isEditModalVisible}
                                    onClose={() => setIsEditModalVisible(false)}
                                    initialData={selectedPlan}  
                                    onSave={handleSaveChanges}
                                    loading={loadingEdit}
                                    setLoading={setLoadingEdit}
                                  />
                                  <DeleteComponent
                                    entityName={'Plan'}
                                    onDelete={() => handleDelete(plan.id)}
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
      
    </>
  );
};

export default Plan;
