import React from 'react'
import { formatDistanceToNow } from 'date-fns';
import { FaCircle } from 'react-icons/fa';

const RecentActivity = ({ activities }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md overflow-y-auto max-h-80">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h2>
            <div className="space-y-3">
                {activities && activities.length > 0 ? (
                    activities
                        // Sort by createdAt (most recent first)
                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                        // Filter out similar activities (you can customize the comparison logic)
                        .filter((activity, index, self) =>
                            index === self.findIndex((a) =>
                                a.studentId?._id === activity.studentId?._id && // Ensure unique student
                                a.acivityType === activity.acivityType && // Ensure unique activity type
                                a.exam === activity.exam // Ensure unique exam
                            )
                        )
                        // Limit to 5 items
                        .slice(0, 5)
                        // Map over the filtered and limited list
                        .map((activity) => (
                            <div key={activity._id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <FaCircle className="text-teal-500 text-xs mt-1.5 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-700">
                                        <span className="font-semibold text-gray-900">{activity.studentId?.name}</span>{' '}
                                        <span className="text-gray-600">{activity.acivityType}</span>{' '}
                                        <span className="font-semibold text-gray-900">{activity.exam}</span>
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                                    </p>
                                </div>
                            </div>
                        ))
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500 text-sm">No activities found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecentActivity;
