import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import StaffModal from './StaffModal';
import { FetchStaff,DeleteStaff } from '../../../Services/Staff';
import { toast } from 'react-toastify';
import DeleteComponent from "../../DeleteComponent";
import Loader from '../../../ShareModule/Loader';
import DataTable from '../../DataTable';
import EditStaffModal from './EditStaffModal';
import { exportToExcel,exportToPDF } from "../../Utils/Utils";
import ViewModal from './ViewModal';

const Staff = () => {
  const [menuList, setMenuList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const rst_id = btoa(localStorage.getItem("rst_id"));
  const [loading, setLoading] = useState(true);

  // Fetch restaurant data from API
  const fetchMenu = async (id) => {
    setLoading(true);
    try {
      const { data } = await FetchStaff(id);
      setMenuList(data);
      console.log(data)
    } catch (err) {
      console.error('Failed to fetch restaurants', err);
    }finally{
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
      
      const response = await DeleteStaff(id);
      if (response.status === 200) {
        toast.success(response.message || 'Staff deleted successfully');
        fetchMenu(rst_id);
        return { status: response.status, message: response.message }; // Return response
      } else {
        toast.error(response.message || 'Failed to delete Staff');
        return { status: response.status, message: response.message }; // Return response
      }
    } catch (error) {
      console.error("Failed to delete Staff", error);
      toast.error('Failed to delete Staff');
      return { status: 500, message: 'Failed to delete Staff' }; // Return error response
    }
  };

  const columns = [
    { key: "emp_id", label: "Emp Id" },
    { key: "name", label: "Name" },
    { key: "mobile", label: "Mobile" },
    { key: "gender", label: "Gender" },
    { key: "salary", label: "Salary" },
    { key: "image", label: "Image" },
    { key: "status", label: "Status" },
  ];

  const columns1 = ['emp_id','name', 'mobile', 'gender','salary','status'];

  const handleExcelExport = () => {
    exportToExcel(menuList, columns1, 'staff.xlsx');
  };
  const handlePDFExport = () => {
    exportToPDF(columns1, menuList, 'staff.pdf');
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
                <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon> Staff
              </h5>
            </div>
            <div className="col-lg-6">
              <div className="btn_sec txt_right">
                <button
                  type="button"
                  className="btnn"
                  onClick={() => setModalVisible(true)}
                >
                  Add New Staff
                </button>
              </div>
            </div>
          </div>
        </div>

        <StaffModal isVisible={modalVisible} onClose={handleCloseModal} />

        <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div className="dashboard-card" id="table-card">
                <div className="dashboard-card-heading">
                  <div className="tb-heading">
                    <h5 className="mb-0">
                      <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>
                      Staff List
                    </h5>
                  </div>
                  <div className="dashboard-card-heading-right"></div>
                </div>

                <DataTable
                  data={menuList}
                  columns={columns}
                  onDelete={handleDelete}
                  EditModal={EditStaffModal}
                  DeleteModal={DeleteComponent}
                  itemsPerPage={10}
                  handleExcelExport={handleExcelExport}
                  handlePDFExport={handlePDFExport}
                  fetchMenu={fetchMenu}
                  heading={'Staff'}
                />

              </div>
            </div>
          </div>
        </div>
      </div>
     
    </>
  );
};

export default Staff;
