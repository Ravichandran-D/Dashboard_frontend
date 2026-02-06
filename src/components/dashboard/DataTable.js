import React, { useState } from 'react';
import { FaDownload, FaSearch } from 'react-icons/fa';

const DataTable = ({ data = [] }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Filter data based on search term
    const filteredData = data.filter(item => {
        const searchLower = searchTerm.toLowerCase();
        return (
            item.name?.toLowerCase().includes(searchLower) ||
            item.examName?.toLowerCase().includes(searchLower) ||
            item.date?.toLowerCase().includes(searchLower)
        );
    });

    // Pagination
    const totalPages = Math.ceil(filteredData.length / entriesPerPage);
    const startIdx = (currentPage - 1) * entriesPerPage;
    const paginatedData = filteredData.slice(startIdx, startIdx + entriesPerPage);

    const handleExport = () => {
        // Create CSV content
        const headers = ['SL NO', 'DATE', 'EXAM NAME', 'STUDENTS', 'PASSED', 'FAILED', 'PENDING'];
        const csvContent = [
            headers.join(','),
            ...paginatedData.map((item, idx) =>
                [
                    startIdx + idx + 1,
                    item.date || '-',
                    item.examName || '-',
                    item.students || 0,
                    item.passed || 0,
                    item.failed || 0,
                    item.pending || 0
                ].join(',')
            )
        ].join('\n');

        // Create blob and download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `exam-data-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Table Controls */}
            <div className="flex items-center justify-between mb-6 gap-4">
                {/* Left Side - Entries Dropdown */}
                <div className="flex items-center space-x-2">
                    <label htmlFor="entries" className="text-sm font-medium text-gray-700">Show</label>
                    <select
                        id="entries"
                        value={entriesPerPage}
                        onChange={(e) => {
                            setEntriesPerPage(parseInt(e.target.value));
                            setCurrentPage(1);
                        }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                    </select>
                    <span className="text-sm text-gray-700">entries</span>
                </div>

                {/* Right Side - Search and Export */}
                <div className="flex items-center space-x-3">
                    {/* Search Input */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search exam or date..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <FaSearch className="absolute right-3 top-3 text-gray-400" />
                    </div>

                    {/* Export Button */}
                    <button
                        onClick={handleExport}
                        className="flex items-center space-x-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors font-medium"
                    >
                        <FaDownload />
                        <span>Export</span>
                    </button>
                </div>
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-100 border-b-2 border-gray-300">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">SL NO</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">DATE</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">EXAM NAME</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">STUDENTS</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PASSED</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">FAILED</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PENDING</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((item, idx) => (
                                <tr key={idx} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-900">{startIdx + idx + 1}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{item.date || '-'}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.examName || '-'}</td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{item.students || 0}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                            {item.passed || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                                            {item.failed || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                                            {item.pending || 0}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                                    No data available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                    Showing {startIdx + 1} to {Math.min(startIdx + entriesPerPage, filteredData.length)} of {filteredData.length} entries
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
                    >
                        Previous
                    </button>
                    <div className="flex items-center space-x-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-2 rounded-lg font-medium text-sm ${
                                    currentPage === page
                                        ? 'bg-teal-500 text-white'
                                        : 'border border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DataTable;
