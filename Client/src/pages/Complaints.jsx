import React from "react";
import { useParams } from "react-router-dom";
import { complaintsHistory } from "../assets/assets"; 
import { Link } from "react-router-dom"; 


const Complaints = () => {
  const { id } = useParams();

 // -----------------------
  // Case 1: Complaint form
  // -----------------------
  if (id) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100 py-10 px-6">
        <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-2xl">
          <h1 className="text-2xl font-semibold mb-2 text-gray-900">
            File a Complaint with <span className="capitalize">{id}</span>
          </h1>
          <p className="text-gray-500 mb-6">
            Please select your issue from the list below or describe it.
          </p>

          {/* Common Issues */}
          <label className="block text-gray-700 text-sm mb-2">Common Issues</label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-green-500 focus:outline-none">
            <option>Select a common complaint</option>
            <option>Network Issues</option>
            <option>Billing Problems</option>
            <option>Poor Customer Support</option>
          </select>

          {/* Describe issue */}
          <label className="block text-gray-700 text-sm mb-2">Describe your issue</label>
          <textarea
            placeholder="Please provide details about your complaint..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:ring-2 focus:ring-green-500 focus:outline-none"
            rows="4"
          ></textarea>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">
              Submit Complaint
            </button> OR
            <Link to="/assistant" // 👈 this should match the route of your Assistant page
                className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-news hover:text-white transition"
            >
              <button >
              Chat with a Person
            </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // -----------------------
  // Case 2: Complaints history
  // -----------------------
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold mb-2 text-gray-900">My Complaints</h1>
        <p className="text-gray-500 mb-6">
          Here is a history of your complaints and their current status.
        </p>

        {complaintsHistory.length === 0 ? (
          <p className="text-gray-500">No complaints submitted yet.</p>
        ) : (
          <table className="w-full border-collapse text-base">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-700">
                <th className="p-3 border-b border-gray-200 font-medium">Complaint ID</th>
                <th className="p-3 border-b border-gray-200 font-medium">Company</th>
                <th className="p-3 border-b border-gray-200 font-medium">Issue</th>
                <th className="p-3 border-b border-gray-200 font-medium">Date</th>
                <th className="p-3 border-b border-gray-200 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaintsHistory.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b border-gray-200">{c.id}</td>
                  <td className="p-3 border-b border-gray-200">{c.company}</td>
                  <td className="p-3 border-b border-gray-200">{c.issue}</td>
                  <td className="p-3 border-b border-gray-200">{c.date}</td>
                  <td className="p-3 border-b border-gray-200">
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium
                        ${
                          c.status === "Resolved"
                            ? "bg-green-600 text-white"
                            : c.status === "In Progress"
                            ? "bg-gray-200 text-gray-800"
                            : "bg-red-500 text-white"
                        }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Complaints;
