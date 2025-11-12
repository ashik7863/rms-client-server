const DB = require("../config");
const dbInstance = new DB();

const AddStock = async (req, res) => {
    try {
      await dbInstance.connect();
  
      const { rst_id,item_id, qty} = req.body;
  
      if (!qty || !item_id) {
        return res.json({
          status: 400,
          msg: "Please Fillup Mendatory Fields...!!",
        });
      }
  
      let today = new Date();
      let today1 = today.toISOString().split("T")[0];

      let data=await dbInstance.arr(
        `SELECT * FROM perday_stock WHERE item_id=? AND stock_date=? AND rst_id=?`,[item_id,today1,rst_id]
      );
      let result;
      if(data){
        let id=data.id;
        let add_qty=data.add_qty;
        let rem_qty=data.rem_qty;
        add_qty+=qty;
        rem_qty+=qty;

        result=await dbInstance.query(
          `UPDATE perday_stock SET add_qty=?,rem_qty=? WHERE id=?`,[add_qty,rem_qty,id]
        );
      }else{
        result = await dbInstance.query(
          `INSERT INTO perday_stock (item_id,stock_date, add_qty, rem_qty,rst_id)
           VALUES (?,?, ?, ?,?)`,
          [
          item_id,
          today1,
            qty,
            qty,
            rst_id
          ]
        );
      }      
    
      if (result.affectedRows > 0) {
        return res.json({
          status: 200,
          msg: "Stock Added Successfully",
        });
      } else {
        return res.json({
          status: 400,
          msg: "Error While Submitting",
        });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    } finally {
      await dbInstance.close();
    }
  };

  const FetchAllStockItem = async (req, res) => {
      try {
        await dbInstance.connect();
        let { id } = req.params;
        let rst_id = id;
        
        // Fetch all menu items for the given restaurant
        const menu = await dbInstance.fetch(
          `SELECT * FROM menu_item WHERE rst_id=? ORDER BY id DESC`,
          [rst_id]
        );
        
        let today = new Date();
        let today1 = today.toISOString().split("T")[0];
  
        let menuItemList = await Promise.all(
          menu.map(async (item) => {
            let menu_id = item.menu_id;
            
            const menu_name = await dbInstance.arr(
              `SELECT menu_name FROM menu WHERE menu_id=?`,
              [menu_id]
            );

            let item_id = item.item_id;
            let stockdata=await dbInstance.arr(
              `SELECT add_qty,rem_qty FROM perday_stock WHERE item_id=? AND stock_date=? AND rst_id=?`,[item_id,today1,rst_id]
            );

            return { ...item, menu_name: menu_name?.menu_name || '', add_qty: stockdata?.add_qty || '', rem_qty: stockdata?.rem_qty || '' };
          })
        );
  
        if (menuItemList.length > 0) {
          return res.json({
            status: 200,
            data: menuItemList,
            msg: "Menu items fetched successfully",
          });
        } else {
          return res.json({
            status: 404,
            msg: "No menu items found",
          });
        }
    
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
      } finally {
        await dbInstance.close();
      }
    };

    const FetchStockHistory = async (req, res) => {
      try {
        await dbInstance.connect();
        let { id } = req.params; // rst_id
        let rst_id = id;
    
        // Fetch stock entries for today
        const stockList = await dbInstance.fetch(
          `SELECT * FROM perday_stock WHERE item_id = ? ORDER BY id DESC`,
          [rst_id]
        );
    
        // Map through the stock list and attach menu_item name
        let finalList = await Promise.all(
          stockList.map(async (stockItem) => {
            const item_id = stockItem.item_id;
    
            // Fetch the menu_item based on item_id
            const menuItem = await dbInstance.arr(
              `SELECT name FROM menu_item WHERE item_id = ?`,
              [item_id]
            );
    
            return {
              ...stockItem,
              item_name: menuItem?.name || '',
            };
          })
        );
    
        if (finalList.length > 0) {
          return res.json({
            status: 200,
            data: finalList,
            msg: "Stock data fetched successfully",
          });
        } else {
          return res.json({
            status: 404,
            msg: "No stock data found",
          });
        }
    
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
      } finally {
        await dbInstance.close();
      }
    };
    

  module.exports = {
    AddStock,FetchAllStockItem,FetchStockHistory
  };