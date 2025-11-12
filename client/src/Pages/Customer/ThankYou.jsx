// ThankYou.js
import React from 'react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
    console.log('Thanks')
  return (
    <div className="thankYouPage__container">
      <div className="thankYouPage__content">
        <h1 className="thankYouPage__title">Thank You!</h1>
        <p className="thankYouPage__message">
          You have successfully logged out. We hope to serve you again soon!
        </p>
        <div className="thankYouPage__buttons">          
          <Link to="/" className="thankYouPage__button thankYouPage__button--home">Go to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
