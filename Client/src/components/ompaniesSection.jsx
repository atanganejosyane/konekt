import React, { useState } from "react";
import { companies } from "../assets/assets";
import CompanyCard from "./CompanyCard";
import CompanyModal from "./CompanyModal";
import Title from "./Title";

const CompaniesSection = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <Title
            title="Select a Company"
            subTitle="Choose a service provider to file a complaint or get support."
          />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {companies.map((company, index) => (
            <CompanyCard
              key={index}
              company={company}
              onClick={setSelectedCompany} // 🔥 opens modal
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <CompanyModal
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
      />
    </section>
  );
};

export default CompaniesSection;
