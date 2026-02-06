import { Link } from "react-router-dom";

const StatsCard = ({ title, value, icon: Icon, trend, bgColor }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-shadow duration-300">
            {/* Icon Box */}
            <div className="flex items-center justify-between mb-4">
                <div className={`${bgColor} p-4 rounded-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                </div>
            </div>

            {/* Content */}
            <div className="mb-4">
                <p className="text-gray-600 text-sm font-medium">{title}</p>
                <h3 className="text-4xl font-bold text-gray-900 mt-2">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                </h3>
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Just updated</span>
                    {title === "Total Students" ? (
                        <Link to="students" className="text-teal-600 text-xs hover:text-teal-700 font-semibold hover:underline">
                            View →
                        </Link>
                    ) : (
                        <Link to="exams" className="text-teal-600 text-xs hover:text-teal-700 font-semibold hover:underline">
                            View →
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
};

export default StatsCard;