const nodemailer = require('nodemailer');
const DB = require("../config");
const { HashPassword } = require("../Services/Functions");
const { deleteFile } = require("../DeleteFile");
const dbInstance = new DB();

function generateRestaurantId() {
  const prefix = "RS";
  const randomDigits = Math.floor(100000000 + Math.random() * 900000000);
  return `${prefix}${randomDigits}`;
}

const AddRestaurant = async (req, res) => {
  try {
    await dbInstance.connect();

    const { restaurant_name, email, mobile, owner, address } = req.body;

    if (req.body.password.length < 8) {
      return res.json({
        status: 500,
        msg: "Password should be at least 8 characters long.",
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.json({
        status: 500,
        msg: "Invalid Mobile no.",
      });
    }

    let password = HashPassword(req.body.password);
    // Check for duplicates
    const duplicateCheck = await dbInstance.num(
      `SELECT id FROM restaurant WHERE restaurant_name = ? OR email=? OR mobile=?`,
      [restaurant_name, email, mobile]
    );

    if (duplicateCheck > 0) {
      return res.json({
        status: 500,
        msg: "Duplicate Restaurant",
      });
    }
    const restaurantId = generateRestaurantId();
    const logo = req.files.logo ? req.files.logo[0].path : null;
    const documents = req.files.documents
      ? req.files.documents.map((file) => file.path)
      : [];

    // Insert new restaurant
    let today = new Date();
    let today1 = today.toISOString().split("T")[0];
    const result = await dbInstance.query(
      `INSERT INTO restaurant (rst_id,owner, email, mobile, password, restaurant_name, address,status,logo,cr_date,docs,is_logged)
       VALUES (?,?, ?, ?, ?, ?, ?,?,?,?,?,?)`,
      [
        restaurantId,
        owner,
        email,
        mobile,
        password,
        restaurant_name,
        address,
        "Active",
        logo,
        today1,
        documents,
        "No",
      ]
    );

    const nextMonth = new Date();
    nextMonth.setMonth(today.getMonth() + 1);
    let nextMonth1 = nextMonth.toISOString().split("T")[0];
    const result1 = await dbInstance.query(
      `INSERT INTO plan_details (rst_id,plan_id, start_date,end_date,status,amount,plan_name)
       VALUES (?,?, ?, ?, ?,?,?)`,
      [restaurantId, 1, today1, nextMonth1, "Running", 0, "Free Trial"]
    );

    if (result.affectedRows > 0) {
      return res.json({
        status: 200,
        msg: "Restaurant Created Successfully",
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

const FetchAllRestaurants = async (req, res) => {
  try {
    await dbInstance.connect();

    // Fetch all restaurants
    const restaurants = await dbInstance.fetch(
      `SELECT * 
       FROM restaurant WHERE email!=?`,
      ["superadmin@gmail.com"]
    );

    let updRestList = await Promise.all(
      restaurants.map(async (item) => {
        let rstId = item.rst_id;

        const newList = await dbInstance.fetch(
          `SELECT * 
           FROM plan_details WHERE rst_id=?`,
          [rstId]
        );

        return { ...item, plan_details: newList || "" };
      })
    );

    if (restaurants.length > 0) {
      return res.json({
        status: 200,
        data: updRestList,
        msg: "Restaurants fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No restaurants found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

const UpdateRestaurant = async (req, res) => {
  try {
    await dbInstance.connect();

    const {
      id,
      restaurant_name,
      email,
      mobile,
      password,
      owner,
      address,
      status,
    } = req.body;

    if (!/^\d{10}$/.test(mobile)) {
      return res.json({
        status: 500,
        msg: "Invalid Mobile no.",
      });
    }

    // Check if the restaurant exists
    const existingRestaurant = await dbInstance.arr(
      `SELECT id,logo,docs FROM restaurant WHERE id = ?`,
      [id]
    );

    if (!existingRestaurant) {
      return res.json({
        status: 404,
        msg: "Restaurant not found",
      });
    }

    let logo = req.files.logo ? req.files.logo[0].path : null;
    if (logo) {
      deleteFile(existingRestaurant.logo);
    } else {
      logo = existingRestaurant.logo;
    }

    let documents = req.files.documents
      ? req.files.documents.map((file) => file.path)
      : [];
    if (documents) {
      let docs = JSON.parse(existingRestaurant.docs);
      if (docs != "[]") {
        docs.forEach((item) => {
          deleteFile(item);
        });
      }
    } else {
      documents = existingRestaurant.docs;
    }

    // Update restaurant details
    const result = await dbInstance.query(
      `UPDATE restaurant
       SET docs=?,logo=?,restaurant_name = ?, email = ?, mobile = ?, owner = ?, address = ?,status=?
       WHERE id = ?`,
      [
        documents,
        logo,
        restaurant_name,
        email,
        mobile,
        owner,
        address,
        status,
        id,
      ]
    );

    if (result.affectedRows > 0) {
      return res.json({
        status: 200,
        msg: "Restaurant Updated Successfully",
      });
    } else {
      return res.json({
        status: 400,
        msg: "Error While Updating",
      });
    }

  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};


const DeleteRestaurants = async (req, res) => {
  try {
    await dbInstance.connect();
    let { id } = req.body;

    const restaurants = await dbInstance.num(
      `SELECT id 
       FROM restaurant WHERE rst_id=?`,
      [id]
    );

    if (restaurants > 0) {
      const getRestaurant = await dbInstance.arr(
        `SELECT logo,docs 
         FROM restaurant WHERE rst_id=?`,
        [id]
      );

      deleteFile(getRestaurant?.logo);
      let docs = JSON.parse(getRestaurant.docs);
      docs?.map((doc) => {
        deleteFile(doc);
      });

      const delete_res = await dbInstance.query(
        `DELETE 
         FROM restaurant WHERE rst_id=?`,
        [id]
      );
      const delete_plan = await dbInstance.query(
        `DELETE 
         FROM plan_details WHERE rst_id=?`,
        [id]
      );

      if (delete_res) {
        return res.json({
          status: 200,
          msg: "Restaurants deleted successfully",
        });
      } else {
        return res.json({
          status: 500,
          msg: "Error while deleting",
        });
      }
    } else {
      return res.json({
        status: 404,
        msg: "No restaurants found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

const FetchCustomer = async (req, res) => {
  try {
    await dbInstance.connect();
    let id = req.params.id;

    const customer = await dbInstance.fetch(
      `SELECT name,mobile,cr_date 
       FROM table_book WHERE rst_id=? ORDER BY id DESC`,
      [id]
    );
    const uniqueData = Array.from(
      new Map(customer.map((item) => [item.mobile, item])).values()
    );

    if (customer.length > 0) {
      return res.json({
        status: 200,
        data: uniqueData,
        msg: "Customer fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No customer found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};
const FetchRestaurantById = async (req, res) => {
  try {
    await dbInstance.connect();
    let id = req.params.id;

    const restaurant = await dbInstance.fetch(
      `SELECT * 
       FROM restaurant WHERE rst_id=?`,
      [id]
    );

    if (restaurant.length > 0) {
      return res.json({
        status: 200,
        data: restaurant,
        msg: "Restaurant fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No restaurant found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};
const calculateRemainingDays = (endDate) => {
  const today = new Date();
  const end = new Date(endDate);
  const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff : 0;
};
const FetchPlanDetailsById = async (req, res) => {
  try {
    await dbInstance.connect();
    let id = req.params.id;

    const restaurant = await dbInstance.fetch(
      `SELECT * 
       FROM plan_details WHERE rst_id=?`,
      [id]
    );

    restaurant.forEach((val) => {
      val.remaining = calculateRemainingDays(val.end_date);
    });

    if (restaurant.length > 0) {
      return res.json({
        status: 200,
        data: restaurant,
        msg: "Plan details fetched successfully",
      });
    } else {
      return res.json({
        status: 404,
        msg: "No plan details found",
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

const AddPurcahsePlan = async (req, res) => {
  try {
    await dbInstance.connect();
    const { rst_id, plan_id } = req.body;

    const nextMonth = new Date();
    nextMonth.setMonth(today.getMonth() + 1);
    let nextMonth1 = nextMonth.toISOString().split("T")[0];
    const result1 = await dbInstance.query(
      `INSERT INTO plan_details (rst_id,plan_id, start_date,end_date,status,amount,plan_name)
       VALUES (?,?, ?, ?, ?,?,?)`,
      [restaurantId, 1, today1, nextMonth1, "Running", 0, "Free Trial"]
    );

    if (result1.affectedRows > 0) {
      return res.json({
        status: 200,
        msg: "Plan Purchased Successfully",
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


function sendResetEmail(toEmail, id) {
  id=btoa(id);
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'princeashik875@gmail.com',
      pass: 'tacd trpx yrtx ydxu', 
    },
  });

  let mailOptions = {
    from: 'no-reply@clouddigitalhub.com',
    to: toEmail,
    subject: 'RMS Login Status Reset',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px; background-color: #f9f9f9; text-align: center;">
        <h2 style="color: #333;">Reset Restaurant Login Status</h2>
        <p style="font-size: 16px; color: #555;">
          Dear User,
        </p>
        <p style="font-size: 16px; color: #555;">
          We have received a request to reset the login status of your restaurant. Please confirm if you want to proceed.
        </p>
        <div style="margin: 20px 0;">
          <a href="https://clouddigitalhub.com/reset-login/${id}" style="text-decoration: none; padding: 10px 20px; background-color: #28a745; color: #fff; border-radius: 5px; font-size: 16px; margin-right: 10px;">Yes</a>
          <a href="#" style="text-decoration: none; padding: 10px 20px; background-color: #dc3545; color: #fff; border-radius: 5px; font-size: 16px;">No</a>
        </div>
        <p style="font-size: 16px; color: #555;">
          If you did not request this change, you can safely ignore this email.
        </p>
        <p style="font-size: 16px; color: #555; margin-top: 30px;">
          Best regards,<br>
          <strong>RMS Support Team</strong>
        </p>
      </div>
    `,
  };

  try {
    let info = transporter.sendMail(mailOptions);

  } catch (error) {
    console.log('Error sending email: ', error);
  }
}

const ResetRestaurantLoginMail = async (req, res) => {
  try {
    await dbInstance.connect();

    const {
      id,email
    } = req.body;

    let sendmail=await sendResetEmail(email,id);
    let data=await dbInstance.query(`UPDATE restaurant SET login_reset=? WHERE id=?`,['Yes',id]);
    
      return res.json({
        status: 200,
        msg: "Email Send Successfully",
      });
  

  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

const ResetRestaurantLogin = async (req, res) => {
  try {
    await dbInstance.connect();

    const {
      id
    } = req.body;

    let data=await dbInstance.query(`UPDATE restaurant SET login_reset=?,is_logged=? WHERE rst_id=?`,['No','No',id]);
    
      return res.json({
        status: 200,
        msg: "Updated Successfully....!!",
      });
  

  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await dbInstance.close();
  }
};

module.exports = {
  AddRestaurant,
  UpdateRestaurant,
  FetchAllRestaurants,
  DeleteRestaurants,
  FetchCustomer,
  FetchRestaurantById,
  FetchPlanDetailsById,
  ResetRestaurantLoginMail,
  ResetRestaurantLogin
};
