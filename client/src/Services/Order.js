import ApiClient from './ApiClient';

// Fetch students

export const FetchOrderByMobile = async (mobile) => {
  try {
      const response = await ApiClient.get(`/fetch-order-by-mobile/${mobile}`);
      return response.data;
    } catch (error) {
      console.error('Error creating menu', error);
      throw error;
    }
};

export const FetchOrderRestaurant = async (id) => {

  try {
      const response = await ApiClient.get(`/fetch-order-by-restaurant/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error creating menu', error);
      throw error;
    }
};

export const AddOrderAdmin= async (resData) => {
  try {
      const response = await ApiClient.post('/create-order-admin', resData,{
        headers: {
            'Content-Type': 'application/json',
          }
      });
      return response.data;
    } catch (error) {
      console.error('Error creating order', error);
      throw error;
    }
};

export const FetchOrderByIdAdmin = async (id) => {

  try {
      const response = await ApiClient.get(`/fetch-order-by-id-admin/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order', error);
      throw error;
    }
};

export const CancelOrderByIdAdmin = async (id) => {

  try {
      const response = await ApiClient.get(`/cancel-order-by-id-admin/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order', error);
      throw error;
    }
};