import React from "react";
import { useNavigate } from "react-router-dom";

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();

  return (
    <div
      className="group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 
      transition-all duration-500 cursor-pointer bg-white"
      onClick={() => navigate(`/Complaints/${company.name.toLowerCase()}`)} // 👈 navigate with name
    >
      {/* Logo Section */}
      <div className="relative h-48 overflow-hidden flex items-center justify-center bg-gray-50">
        <img
          src={company.logo}
          alt={`${company.name} logo`}
          className="max-h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Info Section */}
      <div className="p-5">
        <h3 className="text-xl font-semibold">{company.name}</h3>
        <p className="text-sm text-gray-600 mt-3 leading-relaxed">
          {company.description}
        </p>
      </div>
    </div>
  );
};

export default CompanyCard;
