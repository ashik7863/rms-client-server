import ApiClient from './ApiClient';
export const FetchAllRestaurantReport = async () => {
    try {
        const response = await ApiClient.get('/report/all-restaurant');
        return response.data;
      } catch (error) {
        console.error('Error fetching reports', error);
        throw error;
      }
  };