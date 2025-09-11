import React from "react";
import { Link } from "react-router-dom";

const CompanyModal = ({ company, onClose }) => {
  if (!company) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      {/* Blurred Background */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div className="relative bg-white rounded-xl shadow-lg w-full max-w-md p-6 z-10">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        {/* Company Logo */}
        <div className="flex justify-center mb-4">
          <img
            src={company.logo}
            alt={company.name}
            className="w-32 h-32 object-contain bg-gray-100 p-4 rounded-lg shadow"
          />
        </div>

        <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
          What would you like to do with{" "}
          <span className="capitalize text-green-600">{company.name}</span>?
        </h2>

        <div className="flex flex-col gap-3">
          <Link
            to={`/complaints/${company.slug}`}
            className="bg-green-600 text-white px-5 py-2 rounded-lg text-center hover:bg-green-700 transition"
          >
            File a Complaint
          </Link>

          <Link
            to={`/company/${company.slug}`}
            className="border border-gray-300 px-5 py-2 rounded-lg text-center hover:bg-gray-100 transition"
          >
            View Company Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompanyModal;
