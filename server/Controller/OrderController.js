const DB = require("../config");
const dbInstance = new DB();
// Function to generate a unique order ID
function generateBookId() {
  const prefix = "ORD";
  const randomDigits = Math.floor(100000000 + Math.random() * 900000000);
  return `${prefix}${randomDigits}`;
}

async function updateStockOnOrder(item_id,qty, rst_id) {
  let today = new Date();
  let today1 = today.toISOString().split("T")[0];

  let data = await dbInstance.arr(
    `SELECT * FROM perday_stock WHERE item_id=? AND stock_date=? AND rst_id=?`,
    [item_id, today1, rst_id]
  );
  let stock_qty=data.rem_qty;
  let rem_qty=stock_qty-qty;

  result=await dbInstance.query(
    `UPDATE perday_stock SET rem_qty=? WHERE item_id=? AND stock_date=? AND rst_id=?`,[rem_qty,item_id, today1, rst_id]
  );
}


// Controller for Creating or Updating Order with cart_items merging
const CreateOrder = async (req, res) => {
  try {
    await dbInstance.connect(); // Connect to the database

    const { name, mobile, cart_items, amount, rst_id, tbl_id, nop, order_id } = req.body;
    const isUpdate = Boolean(order_id);
    const orderId = isUpdate ? order_id : generateBookId();
    const cr_date = new Date().toISOString().slice(0, 10);
    const cr_time = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Kolkata',
    });

    let mergedCartItems = [...cart_items];

    if (isUpdate) {
      // Fetch previous cart_items from the DB
      const prev = await dbInstance.arr(
        `SELECT cart_items FROM table_book WHERE order_id = ?`,
        [orderId]
      );

      if (prev?.cart_items) {
        const prevItems = JSON.parse(prev.cart_items);

        // Merge previous and current cart_items
        const itemMap = new Map();
        for (const item of [...prevItems, ...cart_items]) {
          if (itemMap.has(item.item_id)) {
            const existing = itemMap.get(item.item_id);
            existing.quantity += item.quantity;
            itemMap.set(item.item_id, existing);
          } else {
            itemMap.set(item.item_id, { ...item });
          }
        }
        mergedCartItems = Array.from(itemMap.values());
      }
    }

    const jsonString = JSON.stringify(mergedCartItems, null, 2);

    let result;

    if (isUpdate) {
      // Update existing order with merged cart_items
      result = await dbInstance.query(
        `UPDATE table_book SET 
         name=?, mobile=?, cart_items=?, total_amount=?, cr_date=?, cr_time=?, rst_id=?, tbl_id=?, nop=?
         WHERE order_id=?`,
        [
          name,
          mobile,
          jsonString,
          amount,
          cr_date,
          cr_time,
          rst_id,
          tbl_id,
          nop,
          orderId
        ]
      );

      for (const item of cart_items) {
        await updateStockOnOrder(item.item_id, item.quantity, rst_id);
      }
    } else {
      // Insert new order
      result = await dbInstance.query(
        `INSERT INTO table_book 
        (name, mobile, cart_items, status, order_id, total_amount, cr_date, cr_time, rst_id, tbl_id, nop) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name,
          mobile,
          jsonString,
          "Pending",
          orderId,
          amount,
          cr_date,
          cr_time,
          rst_id,
          tbl_id,
          nop
        ]
      );

      // Additional steps for a new order
      const staffDetails = await dbInstance.arr(
        `SELECT staff_id FROM tbl_seat WHERE tbl_id=?`,
        [tbl_id]
      );
      const staffId = staffDetails.staff_id;

      const link = `/admin/order-details/${btoa(orderId)}`;
      await dbInstance.query(
        `INSERT INTO notification
         (emp_id, rst_id, message, cr_date, cr_time, query_id, link)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [staffId, rst_id, `New Order Placed For Rs. ${amount}`, cr_date, cr_time, orderId, link]
      );

      for (const item of cart_items) {
        await updateStockOnOrder(item.item_id, item.quantity, rst_id);
      }

      await dbInstance.query(
        `UPDATE tbl_seat SET status=?, order_id=? WHERE tbl_id=?`,
        ['Reserved', orderId, tbl_id]
      );
    }

    if (result.affectedRows > 0) {
      return res.json({
        status: 200,
        msg: isUpdate ? "Order Updated Successfully" : "Order Created Successfully",
        orderId: orderId,
      });
    } else {
      return res.json({
        status: 400,
        msg: "Error While Submitting Order",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close(); // Close the database connection
  }
};


// Controller for Handling Payment Success  
const PaymentSuccess = async (req, res) => {
  try {
    await dbInstance.connect(); // Connect to the database

    const { payment_id, order_id, tbl_id } = req.body;

    const result = await dbInstance.query(
      `UPDATE table_book SET tran_id = ?, payment_status=? WHERE order_id = ?`,
      [payment_id, "Success", order_id]
    );

    const result1 = await dbInstance.query(
      `UPDATE tbl_seat SET order_id = ? WHERE tbl_id = ?`,
      [order_id, tbl_id]
    );

    if (result.affectedRows > 0) {
      return res.json({
        status: 200,
        msg: "Payment Success! Order Confirmed",
      });
    } else {
      return res.json({
        status: 400,
        msg: "Error While Updating Order Status",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close(); // Close the database connection
  }
};

const FetchOrderByMobile = async (req, res) => {
  try {
    await dbInstance.connect();
    let mobile = req.params.mobile;

    const orders = await dbInstance.fetch(
      `SELECT * 
       FROM table_book WHERE mobile=? ORDER BY id DESC`,
      [mobile]
    );

    let updatedOrder = await Promise.all(
      orders.map(async (item) => {
        let cart_items = JSON.parse(item.cart_items);
        let maxWait = 0;
        if(cart_items){
          for (const { item_id } of cart_items) {          
            const fetchWaiting = await dbInstance.arr(
              `SELECT served_time FROM menu_item WHERE item_id=?`,
              [item_id]
            );
            maxWait = Math.max(maxWait, fetchWaiting?.served_time || 0);
          }
        }                
        return { ...item, maxWait };
      })
    );

    if (updatedOrder.length > 0) {
      return res.json({
        status: 200,
        data: updatedOrder,
        msg: "Order fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No order found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};
const FetchOrderByRestaurant = async (req, res) => {
  try {
    await dbInstance.connect();
    let id = req.params.id;

    const orders = await dbInstance.fetch(
      `SELECT * 
       FROM table_book WHERE rst_id=? ORDER BY id DESC`,
      [id]
    );

    if (orders.length > 0) {
      return res.json({
        status: 200,
        data: orders,
        msg: "Order fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No menu found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

module.exports = {
  CreateOrder,
  PaymentSuccess,
  FetchOrderByMobile,
  FetchOrderByRestaurant,
};
