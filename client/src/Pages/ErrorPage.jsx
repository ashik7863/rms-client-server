import React,{useEffect} from 'react';

const ErrorPage = () => {
  useEffect(() => {
    // Add a single style dynamically
    const style = document.createElement('style');
    style.innerHTML = `
      .dashboard-right {
        margin-left:0px;
      }
    `;
    document.head.appendChild(style);
  }, []);
  return (
    <div className="errorPage__container">
      <div className="errorPage__content">
        <h1 className="errorPage__statusCode">404</h1>
        <h2 className="errorPage__message">Oops! Page Not Found</h2>
        <p className="errorPage__description">
          The page you're looking for might have been removed or is temporarily unavailable.
        </p>
        <a href="/" className="errorPage__homeLink">Go Back to Home</a>
      </div>
    </div>
  );
};

export default ErrorPage;
