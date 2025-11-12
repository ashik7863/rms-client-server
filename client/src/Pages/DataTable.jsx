// DataTable.js
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { imgPath } from "../Services/ImgPath";

const DataTable = ({
  data,
  columns,
  onDelete,
  EditModal,
  DeleteModal,
  itemsPerPage = 10,
  handleExcelExport,
  handlePDFExport,
  fetchMenu,
  heading,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rst_id = btoa(localStorage.getItem("rst_id"));

  console.log(data);

  // Filter and search data
  const filteredData = useMemo(() => {
    return data?.filter((item) =>
      columns.some((column) =>
        item[column.key]
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm, columns]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];
      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Paginate data
  const totalItems = sortedData?.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedData = sortedData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handlers
  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnKey);
      setSortDirection("asc");
    }
  };
  const handleEdit = (item) => {
    setSelectedItem(item);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    fetchMenu(rst_id);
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
        row.deleteCell(actionIndex); // Remove the cell at the Action column index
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
          <h1>Menu Item</h1>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);

    newWindow.document.close();
    newWindow.print();
  };

  const [showViewModal, setShowViewModal] = useState(false);
  const [staffData, setStaffData] = useState([]);
  const handleShowViewModal = (data) => {
    setStaffData(data);
    setShowViewModal(true);
  };
  const handleCloseViewModal = () => setShowViewModal(false);
  function isImage(filePath) {
    if (typeof filePath !== "string") {
      filePath = String(filePath);
    }
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".bmp",
      ".webp",
      ".tiff",
    ];
    const fileExtension = filePath.toLowerCase();
    return imageExtensions.some((extension) =>
      fileExtension.endsWith(extension)
    );
  }

  return (
    <div style={{ maxHeight: "75vh", overflowY: "scroll" }}>
      {/* Search input */}

      <div className="data-searc-se">
        <div className="opp-othe">
          <div className="gorups-btn">
            <Link to="#" className="btns" onClick={handleExcelExport}>
              <iconify-icon icon="uiw:file-excel"></iconify-icon>
            </Link>

            <Link to="#" className="btns" onClick={handlePDFExport}>
              <iconify-icon icon="formkit:filepdf"></iconify-icon>
            </Link>
            <Link to="#" className="btns" onClick={printTable}>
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
                value={searchTerm}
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
                <th>Sl No</th>
                {columns?.map((column) => (
                  <th
                    key={column.key}
                    onClick={() => handleSort(column.key)}
                    style={{ cursor: "pointer" }}
                  >
                    {column.label}{" "}
                    {sortColumn === column.key
                      ? sortDirection === "asc"
                        ? "▲"
                        : "▼"
                      : ""}
                  </th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData?.map((item, index) => (
                <tr key={item.id || index}>
                  <td>{index + 1}</td> {/* Serial Number */}
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.key === "image" ? (
                        <img
                        alt={item.name}
                        style={{ width: "90px" }}
                        className="img-thumbnail"
                        src={
                          item[column.key] !== ""
                            ? `${imgPath}${item[column.key]}`
                            : "../assets/images/no-image.png"
                        }
                      />
                      
                      ) : (
                        item[column.key]
                      )}
                    </td>
                  ))}
                  <td>
                    <button
                      className="action-btn"
                      onClick={() => handleShowViewModal(item)}
                    >
                      <iconify-icon icon="mdi:information-outline" />
                    </button>
                    <button
                      className="action-btn"
                      onClick={() => handleEdit(item)}
                    >
                      <iconify-icon icon="mdi:pencil-outline" />
                    </button>
                    <DeleteModal
                      entityName={heading}
                      onDelete={() => onDelete(item.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Pagination controls */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={`page-link ${currentPage === 1 ? "disabled" : ""}`}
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

      {isEditModalOpen && (
        <EditModal
          isVisible={isEditModalOpen}
          selectedItem={selectedItem}
          onClose={closeEditModal}
          fetchMenuItem={fetchMenu}
        />
      )}

      <div
        className={`modal fade ${showViewModal ? "show" : ""}`}
        style={{
          display: showViewModal ? "block" : "none",
          opacity: showViewModal ? "1" : "0",
        }}
        tabIndex="-1"
        aria-labelledby="viewDetailsModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="viewDetailsModalLabel">
                {heading || "Details"}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleCloseViewModal}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body add-modal">
              <div className="details-list">
                {Object.entries(staffData)?.map(([key, value]) => (
                  <div key={key} className="mb-2">
                    <strong>{key.replace(/_/g, " ")}:</strong>
                    {isImage(value) ? (
                      <div>
                        <img
                          src={`${imgPath}${value}`}
                          alt={key}
                          style={{
                            width: "150px",
                            height: "auto",
                            borderRadius: "8px",
                          }}
                        />
                      </div>
                    ) : (
                      value || "N/A"
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCloseViewModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
