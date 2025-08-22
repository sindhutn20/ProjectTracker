import React from 'react';
import { Link } from 'react-router-dom';


const LoggedOut = () => {
  return (
    <div className="loggedout-container">
      <h2>You have been successfully logged out</h2>
      <Link to="/" className="login-link">Go to Login</Link>
    </div>
  );
};

export default LoggedOut;
