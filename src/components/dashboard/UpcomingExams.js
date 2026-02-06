import React from 'react';
import { formatDateToInput } from '../../utils/dateUtils';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

const UpcomingExams = ({ exams }) => {
    const navigate = useNavigate();

    // Handle view exam
    const handleView = async (id) => {
        await navigate(`/admin/dashboard/exams/${id}`);
    };

    // Get today's date at midnight
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set time to midnight for accurate comparison

    // Filter exams to show only today's and future exams
    const upcomingExams = exams.filter(exam => {
        const examDate = new Date(exam.date);
        return examDate >= today; // Include exams today or in the future
    });

    return (
        <div className="bg-white p-6 rounded-lg shadow-md overflow-y-auto max-h-80">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Upcoming Exams</h2>
            <div className="space-y-3">
                {upcomingExams.length > 0 ? (
                    upcomingExams.map((exam) => {
                        return (
                            <div key={exam._id} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors">
                                <div className="flex items-start space-x-3 flex-1">
                                    <div className="flex-shrink-0 mt-1">
                                        <FaCalendarAlt className="text-teal-500 text-lg" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900">{exam.name}</h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {formatDateToInput(exam.date)} • Ends same day
                                        </p>
                                    </div>
                                </div>
                                <button
                                    className="flex items-center justify-center space-x-2 px-4 py-2 text-sm text-white rounded-lg bg-teal-500 hover:bg-teal-600 transition-colors font-semibold flex-shrink-0 ml-3"
                                    onClick={() => handleView(exam._id)}
                                >
                                    <span>View</span>
                                    <FaArrowRight className="text-xs" />
                                </button>
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500 text-sm">No upcoming exams found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UpcomingExams;
