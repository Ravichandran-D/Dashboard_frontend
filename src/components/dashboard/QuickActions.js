import React from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaBook, FaClipboardCheck } from "react-icons/fa";

const QuickActions = () => {
  return (
    <div className="my-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="exams"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4 font-semibold hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
        >
          <FaPlus className="text-lg" />
          <span>Create New Exam</span>
        </Link>
        <Link
          to="questions"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4 font-semibold hover:shadow-lg hover:from-green-600 hover:to-green-700 transition-all duration-300"
        >
          <FaBook className="text-lg" />
          <span>Manage Questions</span>
        </Link>
        <Link
          to="students"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4 font-semibold hover:shadow-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300"
        >
          <FaClipboardCheck className="text-lg" />
          <span>View Results</span>
        </Link>
      </div>
    </div>
  );
};

export default QuickActions;
