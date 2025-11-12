import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TableModal from "./TableModal";
import { FetchTable, DeleteTable } from "../../../Services/Table";
import { toast } from "react-toastify";
import DeleteComponent from "../../DeleteComponent";
import Loader from "../../../ShareModule/Loader";
import { exportToExcel, exportToPDF } from "../../Utils/Utils";
import DataTable from "../../DataTable";
import EditTableModal from "./EditTableModal";

const Table = () => {
  const [menuList, setMenuList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const rst_id = btoa(localStorage.getItem("rst_id"));

  // Fetch restaurant data from API
  const fetchMenu = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchTable(id);
      setMenuList(data);
    } catch (err) {
      console.error("Failed to fetch table", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu(rst_id);
  }, []);

  // Handle modal close
  const handleCloseModal = () => {
    setModalVisible(false);
    fetchMenu(rst_id);
  };

  const handleDelete = async (id) => {
    try {
      const response = await DeleteTable(id);
      if (response.status === 200) {
        toast.success(response.message || "Table deleted successfully");
        fetchMenu(rst_id);
        return { status: response.status, message: response.message }; // Return response
      } else {
        toast.error(response.message || "Failed to delete Table");
        return { status: response.status, message: response.message }; // Return response
      }
    } catch (error) {
      console.error("Failed to delete Table", error);
      toast.error("Failed to delete Table");
      return { status: 500, message: "Failed to delete Table" }; // Return error response
    }
  };

  if (loading) {
    return <Loader />;
  }

  const columns = [
    { key: "tbl_id", label: "Table Id" },
    { key: "tbl_no", label: "Table No" },
    { key: "seat", label: "Seat" },
    { key: "status", label: "Status" },
    { key: "staff_name", label: "Staff Name" }
  ];

  const columns1 = ['tbl_id', 'tbl_no', 'seat','status','staff_name']; // Columns to export

  const handleExcelExport = () => {
    exportToExcel(menuList, columns1, 'table.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns1, menuList, 'table.pdf');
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
              <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
              Table
            </h5>
          </div>
          <div className="col-lg-6">
            <div className="btn_sec txt_right">
              <button
                type="button"
                className="btnn"
                onClick={() => setModalVisible(true)}
              >
                Add New Table
              </button>
            </div>
          </div>
        </div>
      </div>

      <TableModal isVisible={modalVisible} onClose={handleCloseModal} />

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div className="dashboard-card" id="table-card">
                <div class="dashboard-card-heading">
                  <div className="tb-heading">
                    <h5 class="mb-0">
                      {" "}
                      <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                      Table List
                    </h5>
                  </div>
                  <div class="dashboard-card-heading-right"></div>
                  
                </div>


                <DataTable
                  data={menuList}
                  columns={columns}
                  onDelete={handleDelete}
                  EditModal={EditTableModal}
                  DeleteModal={DeleteComponent}
                  itemsPerPage={10}
                  handleExcelExport={handleExcelExport}
                  handlePDFExport={handlePDFExport}
                  fetchMenu={fetchMenu}
                  heading={'Table'}
                />

                
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Table;
