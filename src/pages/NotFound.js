import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <>
      <h2>404 NotFound</h2>
      <div>
        <Link to="/">Go Back</Link>
      </div>
    </>
  );
};

export default NotFound;
