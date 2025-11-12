import ApiClient from './ApiClient';

// Fetch students
export const CreateRestaurant = async (resData) => {
    try {
        const response = await ApiClient.post('/add-restaurant', resData,{
          headers: {
              'Content-Type': 'multipart/form-data',
            }
        });
        return response.data;
      } catch (error) {
        console.error('Error creating restaurant', error);
        throw error;
      }
};
export const FetchRestaurant = async () => {
  try {
      const response = await ApiClient.get('/fetch-restaurant');
      return response.data;
    } catch (error) {
      console.error('Error creating restaurant', error);
      throw error;
    }
};
export const DeleteRestaurant = async (id) => {
  try {
      const response = await ApiClient.post('/delete-restaurant',{id},{
        headers: {
            'Content-Type': 'application/json',
        },
    });
      return response.data;
    } catch (error) {
      console.error('Error deleting restaurant', error);
      throw error;
    }
};
export const EditRestaurant = async (data) => {
  try {
      const response = await ApiClient.post('/update-restaurant',data,{
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
      return response.data;
    } catch (error) {
      console.error('Error editing restaurant', error);
      throw error;
    }
};

export const FetchRestaurantById = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-restaurant-id/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching restaurant', error);
      throw error;
    }
};
export const FetchNotificationAdmin = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-notification-admin/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching notification', error);
      throw error;
    }
};

export const FetchPlanDetailsById = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-restaurant-plan-details/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching plan details', error);
      throw error;
    }
};
export const ResetRestaurantLoginMail = async (data) => {
  try {
      const response = await ApiClient.post('/reset-restaurant-login-mail',data);
      return response.data;
    } catch (error) {
      console.error('Error editing restaurant', error);
      throw error;
    }
};
export const ResetRestaurantLogin = async (data) => {
  try {
      const response = await ApiClient.post('/reset-restaurant-login',data);
      return response.data;
    } catch (error) {
      console.error('Error editing restaurant', error);
      throw error;
    }
};
export const FetchAllStock = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-all-stock-item/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching menu item', error);
      throw error;
    }
};

export const AddDailySTock = async (data) => {
  try {
      const response = await ApiClient.post('/add-stockqty',data);
      return response.data;
    } catch (error) {
      console.error('Error editing restaurant', error);
      throw error;
    }
};

export const FetchStockHistory = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-stock-history/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching menu item', error);
      throw error;
    }
};