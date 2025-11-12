import ApiClient from './ApiClient';

export const FetchSuperAdminCount = async () => {
    try {
        const response = await ApiClient.get(`/super-admin-count`);
        return response.data;
      } catch (error) {
        console.error('Error fetching customer', error);
        throw error;
      }
  };
  export const FetchAdminCount = async (id) => {
    try {
        const response = await ApiClient.get(`/admin-count/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching customer', error);
        throw error;
      }
  };