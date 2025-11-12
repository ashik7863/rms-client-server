import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMobile: false,
  isMenuExpand: false,
};

const screenWidthSlice = createSlice({
  name: 'screenWidth',
  initialState,
  reducers: {
    setIsMobile: (state, action) => {
      state.isMobile = action.payload;
    },
    setMobileMenuExpand: (state, action) => {
      state.isMenuExpand = action.payload;
    },
  },
});

export const { setIsMobile,setMobileMenuExpand } = screenWidthSlice.actions;

export default screenWidthSlice.reducer;
