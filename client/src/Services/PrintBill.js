const PrintBill = (order, restaurant) => {
  
    const printWindow = window.open("", "_blank", "width=600,height=800");
    printWindow.document.write(`
      <html>
        <head>
          <title>Order Bill</title>
          <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
          <style>
            body {
              font-family: 'Arial', sans-serif;
              background-color: #f3f3f3;
              margin: 0;
              padding: 20px;
              color: #333;
            }
  
            .bill-container {
              max-width: 480px;
              margin: auto;
              background-color: #fff;
              border-radius: 8px;
              box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
              padding: 20px;
            }
  
            h2, h5 {
              text-align: center;
              color: #444;
              margin-bottom: 10px;
              font-weight: 700;
            }
  
            .divider {
              border-top: 1px dashed #ddd;
              margin: 15px 0;
            }
  
            .customer-details, .order-summary {
              margin-bottom: 15px;
            }
  
            .info-row {
              display: flex;
              justify-content: space-between;
              margin: 8px 0;
            }
  
            .items-ordered {
              margin-top: 15px;
            }
  
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
            }
  
            th, td {
              padding: 8px;
              text-align: left;
              border-bottom: 1px solid #eee;
            }
  
            th {
              font-weight: bold;
              color: #333;
            }
  
            .nowrap {
              white-space: nowrap;
            }
  
            .total-amount {
              font-size: 1.2rem;
              font-weight: bold;
              color: #28a745;
              text-align: right;
              margin-top: 15px;
            }
  
            .footer {
              text-align: center;
              margin-top: 20px;
              font-size: 0.9rem;
              color: #888;
            }
  
            .footer p {
              margin: 0;
            }
          </style>
        </head>
        <body>
          <div class="bill-container">
            <h2>${restaurant?.restaurant_name || "Restaurant Name"}</h2>
            <p class="text-center">${restaurant?.address || "Restaurant Address"}</p>
  
            <div class="divider"></div>
  
            <div class="customer-details">
              <h5>Customer Details</h5>
              <div class="info-row">
                <span><strong>Name:</strong></span>
                <span>${order.name}</span>
              </div>
              <div class="info-row">
                <span><strong>Contact:</strong></span>
                <span>${order.mobile}</span>
              </div>
            </div>
  
            <div class="order-summary">
              <h5>Order Summary</h5>
              <div class="info-row">
                <span><strong>Order Date:</strong></span>
                <span>${new Date(order.cr_date).toLocaleDateString()}</span>
              </div>
              <div class="info-row">
                <span><strong>Order Time:</strong></span>
                <span>${order.cr_time}</span>
              </div>
              <div class="info-row">
                <span><strong>Transaction ID:</strong></span>
                <span>${order.tran_id}</span>
              </div>
            </div>
  
            <div class="items-ordered">
              <h5>Items Ordered</h5>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th class="nowrap">Price (₹)</th>
                    <th class="nowrap">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  ${JSON.parse(order.cart_items)
                    .map(
                      (item) => `
                        <tr>
                          <td>${item.name}</td>
                          <td>${item.quantity}</td>
                          <td class="nowrap">₹ ${item.price.toFixed(2)}</td>
                          <td class="nowrap">₹ ${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
  
            <div class="total-amount">
              Grand Total: ₹ ${JSON.parse(order.cart_items)
                .reduce((total, item) => total + item.price * item.quantity, 0)
                .toFixed(2)}
            </div>
  
            <div class="footer">
              <p>Thank you for dining with us!</p>
              <p>We hope to serve you again soon!</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };
  
  export default PrintBill;
  