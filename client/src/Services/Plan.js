import ApiClient from './ApiClient';

// Fetch students
export const AddPlan = async (resData) => {
    try {
        const response = await ApiClient.post('/add-new-plan', resData);
        return response.data;
      } catch (error) {
        console.error('Error creating menu', error);
        throw error;
      }
};
export const FetchAllPlan = async () => {

  try {
      const response = await ApiClient.get(`/fetch-all-plan`);
      return response.data;
    } catch (error) {
      console.error('Error fecthing plan', error);
      throw error;
    }
};

export const UpdatePlan = async (resData) => {
  try {
      const response = await ApiClient.post('/update-plan', resData);
      return response.data;
    } catch (error) {
      console.error('Error updating plan', error);
      throw error;
    }
};
export const DeletePlan = async (id) => {
  try {
      const response = await ApiClient.post('/delete-plan',{id},{
        headers: {
            'Content-Type': 'application/json',
        },
    });
      return response.data;
    } catch (error) {
      console.error('Error deleting plan', error);
      throw error;
    }
};