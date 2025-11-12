import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import MenuItemModal from './MenuItemModal';
import { FetchMenuItem,DeleteMenuItem} from '../../../Services/MenuItem';
import DeleteComponent from "../../DeleteComponent";
import { toast } from 'react-toastify';
import { exportToExcel,exportToPDF } from "../../Utils/Utils";
import Loader from '../../../ShareModule/Loader';

import EditMenuItemModal from './EditMenuItem';
import DataTable from '../../DataTable';

const MenuItem = () => {
  const [menuList, setMenuList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const rst_id = btoa(localStorage.getItem("rst_id"));
  const [loading, setLoading] = useState(true);
  const fetchMenu = async (id) => {
    setLoading(true)
    try {
      const { data } = await FetchMenuItem(atob(id));
      setMenuList(data);
      
    } catch (err) {
      console.error('Failed to fetch restaurants', err);
    }finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchMenu(rst_id);
  }, []);

  const handleCloseModal = () => {
    setModalVisible(false);
    fetchMenu(rst_id);
  };

  const handleDelete = async (id) => {
    try {
      
      const response = await DeleteMenuItem(id);
      if (response.status === 200) {
        toast.success(response.message || 'Menu Item deleted successfully');
        fetchMenu(rst_id);
        return { status: response.status, message: response.message };
      } else {
        toast.error(response.message || 'Failed to delete Menu Item');
        return { status: response.status, message: response.message };
      }
    } catch (error) {
      console.error("Failed to delete Menu Item", error);
      toast.error('Failed to delete Menu Item');
      return { status: 500, message: 'Failed to delete Menu Item' };
    }
  };

  const columns = [
    { key: "menu_name", label: "Menu" },
    { key: "item_id", label: "Item ID" },
    { key: "name", label: "Item Name" },
    { key: "item_type", label: "Type" },
    { key: "image", label: "Image" },
    { key: "served_time", label: "Served Time" },
  ];

  const columns1 = ['menu_name','menu_id', 'name', 'item_type'];

  const handleExcelExport = () => {
    exportToExcel(menuList, columns1, 'menuItem.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns1, menuList, 'menuItem.pdf');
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
        row.deleteCell(actionIndex); // Remove the cell at the Action column index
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
          <h1>Menu Item</h1>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);
  
    newWindow.document.close();
    newWindow.print();
  };

  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedEditItem, setSelectedEditItem] = useState(null);

  const openEditModal = (restaurant) => {
    setSelectedEditItem(restaurant);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setSelectedEditItem(null);
    setEditModalOpen(false);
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
              Menu Item
            </h5>
          </div>
          <div className="col-lg-6">
            <div className="btn_sec txt_right">
              <button
                type="button"
                className="btnn"
                onClick={() => setModalVisible(true)}
              >
                Add Menu Item
              </button>
            </div>
          </div>
        </div>
      </div>

      <MenuItemModal isVisible={modalVisible} onClose={handleCloseModal} />

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div className="dashboard-card" id="table-card">
                <div className="dashboard-card-heading">
                  <div className="tb-heading">
                    <h5 className="mb-0">
                      <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                      Menu Item List
                    </h5>
                  </div>
                  <div className="dashboard-card-heading-right"></div>
                </div>

                <DataTable
                  data={menuList}
                  columns={columns}
                  onDelete={handleDelete}
                  onUpdate={fetchMenu}
                  EditModal={EditMenuItemModal}
                  DeleteModal={DeleteComponent}
                  itemsPerPage={10}
                  handleExcelExport={handleExcelExport}
                  handlePDFExport={handlePDFExport}
                  fetchMenu={fetchMenu}
                  heading={'Menu Item'}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
};

export default MenuItem;
