import React from "react";
import { useParams, Link } from "react-router-dom";
import { companies } from "../assets/assets";
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineGlobeAlt, HiOutlinePhone } from "react-icons/hi";

const Company = () => {
  const { slug } = useParams();
  const company = companies.find((c) => c.slug === slug);

  if (!company) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Company not found</h1>
        <Link to="/Companies" className="text-blue-600 underline">
          Back to Companies
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-white shadow-md py-12 mb-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6 px-4">
          <div className="w-36 h-36 md:w-48 md:h-48 bg-white shadow-lg flex items-center justify-center">
            <img
              src={company.logo}
              alt={company.name}
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">{company.name}</h1>
            <p className="text-gray-600 text-lg">{company.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-10">
        {/* About Section */}
        <section className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-2xl font-semibold mb-3">About {company.name}</h2>
          <p className="text-gray-700 leading-relaxed">{company.about}</p>
        </section>

        {/* Contact Info */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {company.contact.website && (
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center gap-3 hover:shadow-lg transition-shadow duration-300">
              <HiOutlineGlobeAlt className="text-green-600 w-6 h-6" />
              <div>
                <h3 className="font-semibold">Website</h3>
                <a
                  href={company.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  {company.contact.website}
                </a>
              </div>
            </div>
          )}
          {company.contact.headquarters && (
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center gap-3 hover:shadow-lg transition-shadow duration-300">
              <HiOutlineLocationMarker className="text-green-600 w-6 h-6" />
              <div>
                <h3 className="font-semibold">Headquarters</h3>
                <p>{company.contact.headquarters}</p>
              </div>
            </div>
          )}
          {company.contact.customerService && (
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center gap-3 hover:shadow-lg transition-shadow duration-300">
              <HiOutlinePhone className="text-green-600 w-6 h-6" />
              <div>
                <h3 className="font-semibold">Customer Service</h3>
                <p>{company.contact.customerService}</p>
              </div>
            </div>
          )}
          {company.contact.email && (
            <div className="bg-white p-4 rounded-xl shadow-md flex items-center gap-3 hover:shadow-lg transition-shadow duration-300">
              <HiOutlineMail className="text-green-600 w-6 h-6" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p>{company.contact.email}</p>
              </div>
            </div>
          )}
        </section>

        {/* Common Issues */}
        <section className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-2xl font-semibold mb-4">Common Issues</h2>
          <ul className="space-y-2">
            {company.commonIssues.map((issue, idx) => (
              <li
                key={idx}
                className="bg-gray-50 p-3 rounded-lg border-l-4 border-green-600"
              >
                {issue}
              </li>
            ))}
          </ul>
        </section>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap gap-4">
          <Link
            to={`/complaints/${company.slug}`}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition-colors duration-300"
          >
            File a Complaint
          </Link>
          <Link
            to="/Companies"
            className="border border-gray-300 px-6 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors duration-300"
          >
            Back to Companies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Company;
