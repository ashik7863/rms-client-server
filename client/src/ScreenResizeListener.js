import React, { useEffect } from 'react';
import { useLocation } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { setIsMobile,setMobileMenuExpand } from './redux/screenWidthSlice';

const ScreenResizeListener = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const checkScreenWidth = () => {
    if (window.innerWidth < 768 ) {
      dispatch(setIsMobile(true));
    } else {
      dispatch(setIsMobile(false));
      dispatch(setMobileMenuExpand(false));
    }
    if(location.pathname=='/error'){
      dispatch(setIsMobile(true));
    }
  };

  useEffect(() => {
    checkScreenWidth(); // Initial check
    window.addEventListener('resize', checkScreenWidth);

    return () => {
      window.removeEventListener('resize', checkScreenWidth);
    };
  }, [dispatch]);

  return null; // This component doesn't render anything
};

export default ScreenResizeListener;
