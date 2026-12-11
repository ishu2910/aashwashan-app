
import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";

const ThankYouPage = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-gradient-to-br from-teal-50 via-white to-orange-50">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-teal-100 rounded-full p-5">
            <CheckCircle className="w-14 h-14 text-teal-600" />
          </div>
        </div>

        <p className="text-teal-600 font-semibold tracking-wider uppercase text-sm mb-3">
          Request Received
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
          Thank You!
        </h1>

        <p className="text-lg text-gray-600 leading-relaxed mb-4">
          Your appointment request has been successfully received.
        </p>

        <p className="text-gray-700 leading-relaxed mb-8">
          Our team will contact you within 24 hours to confirm your session.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-7 py-3 rounded-xl transition-all"
        >
          Back to Homepage
          <ArrowRight className="w-5 h-5" />
        </Link>

        <p className="text-sm text-gray-400 mt-8">
          Aashwashan | A Safe Place To Start
        </p>
      </div>
    </div>
  );
};

export default ThankYouPage;
