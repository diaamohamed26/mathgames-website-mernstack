import React from "react";
import { Link } from "react-router-dom";

const PaymentSuccess = () => (
  <div className="text-center mt-20">
    <h1 className="text-3xl text-green-600 font-bold mb-4">
      🎉 Payment Successful!
    </h1>
    <p className="mb-6">Your premium games are now unlocked.</p>
    <Link
      to="/"
      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
    >
      Go to Home
    </Link>
  </div>
);

export default PaymentSuccess;
