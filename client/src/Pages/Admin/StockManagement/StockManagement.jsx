import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FetchAllStock } from '../../../Services/Restaurant';
import Loader from "../../../ShareModule/Loader";
import { toast } from "react-toastify";
import AddStockModal from "./AddStockModal";

const StockManagement = () => {
  const navigate=useNavigate();
  const [menuList, setMenuList] = useState([]);

  const [filteredMenuList, setFilteredMenuList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState(""); 

  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [itemsPerPage] = useState(10); // Items per page

  const rst_id = localStorage.getItem("rst_id");

  const [modalVisible, setModalVisible] = useState(false);

  const [modalData, setModalData] = useState([]);

  

  const fetchMenu = async (id) => {
      setLoading(true)
      try {
        const { data } = await FetchAllStock(id);
        setMenuList(data);
        setFilteredMenuList(data);
      } catch (err) {
        console.error('Failed to fetch restaurants', err);
      }finally{
        setLoading(false)
      }
    };

    const handleCloseModal = () => {
      setModalVisible(false);
    };
  
    const handleOpenModal = (data,type) => {
      if(type=='add'){
        setModalVisible(true);
        setModalData(data);
      }else{
        navigate(`/admin/stock-history/${btoa(data)}`);
      }
      
    };
  
    useEffect(() => {
      fetchMenu(rst_id);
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

  return (
    <>
      <div className="nav_heading">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h5 className="mb-0">
              <iconify-icon icon="hugeicons:menu-restaurant"></iconify-icon>{" "}
              Stock Management
            </h5>
          </div>
          
        </div>
      </div>

      <AddStockModal isVisible={modalVisible} onClose={handleCloseModal} modalData={modalData} fetchMenu={fetchMenu}/>

      <div className="row g-0">
        <div className="col-12 col-md-12">
          <div className="ongoing_courses_sec">
            <div className="row g-0">
              <div className="dashboard-card">
                <div className="data-searc-se">
                  <div className="opp-othe">
                    <div className="gorups-btn">
                      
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
                          <th>Menu</th>
                          <th>Item ID</th>
                          <th>Item Name</th>
                          <th>Type</th>                          
                          <th>Stock</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems?.map((order, index) => (
                          <tr key={order.id}>
                            <td>{index + 1}</td>                            
                            <td>{order.menu_name}</td>
                            <td>{order.item_id || "NA"}</td>
                            <td>{order.name || "NA"}</td>
                            
                           
                            <td>
                              <span
                                className={`status bg-${
                                  order.item_type != "Veg"
                                    ? "danger"
                                    : "success"
                                }`}
                              >
                                {order.item_type}
                              </span>
                            </td>
                            <td>
                            {order.rem_qty}
                            </td>
                            <td>
                              <div className="buttn_grop" style={{textAlign:'center'}}>
                              <button
                                onClick={()=>handleOpenModal(order,'add')}
                                className="action-btn"
                              >
                                <iconify-icon icon="mdi:plus" />
                              </button>

                              <button
                                onClick={()=>handleOpenModal(order.item_id,'view')}
                                className="action-btn"
                              >
                                <iconify-icon icon="mdi:information-outline" />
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

export default StockManagement;
