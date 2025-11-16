import React from "react";
import { Link } from "react-router-dom";

const PaymentCancel = () => (
  <div className="text-center mt-20">
    <h1 className="text-3xl text-red-600 font-bold mb-4">
      ❌ Payment Canceled
    </h1>
    <p className="mb-6">You can try again anytime.</p>
    <Link
      to="/payment"
      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
    >
      Retry Payment
    </Link>
  </div>
);

export default PaymentCancel;
