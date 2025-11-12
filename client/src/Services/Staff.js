import ApiClient from './ApiClient';

// Fetch students
export const CreateStaff= async (resData) => {
    try {
        const response = await ApiClient.post('/add-staff', resData);
        return response.data;
      } catch (error) {
        console.error('Error creating staff', error);
        throw error;
      }
};
export const FetchStaff = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-staff/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching staff', error);
      throw error;
    }
};
export const DeleteStaff = async (id) => {
  try {
      const response = await ApiClient.post('/delete-staff',{id},{
        headers: {
            'Content-Type': 'application/json',
        },
    });
      return response.data;
    } catch (error) {
      console.error('Error deleting staff', error);
      throw error;
    }
};
export const UpdateStaff= async (resData) => {
  try {
      const response = await ApiClient.post('/update-staff', resData);
      return response.data;
    } catch (error) {
      console.error('Error updating staff', error);
      throw error;
    }
};
export const FetchStaffDetails = async (id) => {
  try {
      const response = await ApiClient.get(`/fetch-staff-details/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching staff details', error);
      throw error;
    }
};
export const StaffForgotpassword = async (resData) => {
  try {
      const response = await ApiClient.post('/staff-forgot-password', resData, {
          headers: {
              'Content-Type': 'application/json',
          },
      });
      return response.data;
  } catch (error) {
      console.error('Error while sending otp', error);
      throw error;
  }
};
export const StaffVerifyOtp = async (resData) => {
  try {
      const response = await ApiClient.post('/staff-verify-otp', resData, {
          headers: {
              'Content-Type': 'application/json',
          },
      });
      return response.data;
  } catch (error) {
      throw error;
  }
};
export const StaffResetpassword = async (resData) => {
  try {
      const response = await ApiClient.post('/staff-reset-password', resData, {
          headers: {
              'Content-Type': 'application/json',
          },
      });
      return response.data;
  } catch (error) {
      throw error;
  }
};