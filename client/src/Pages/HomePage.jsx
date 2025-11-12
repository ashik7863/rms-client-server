import React from "react";

import { Helmet } from 'react-helmet-async';
const HomePage = () => {
  return (
    <>
      <Helmet>
      <title>Table Booking System</title>
    </Helmet>
      <iframe
        src="https://clouddigitalhub.com/website/"
        title="Table Booking System"
        style={{ width: "100%", height: "100vh", border: "none",overflowY:'hidden' }}
      />

    </>
  );
};

export default HomePage;
