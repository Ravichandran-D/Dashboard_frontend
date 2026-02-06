import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FaHome, FaUser, FaCalendarDay, FaUserGraduate, FaRegQuestionCircle, FaUserCircle, 
    FaChartLine, FaCog, FaServer, FaDesktop, FaChevronDown, FaFileAlt, FaLock, 
    FaCalculator, FaWallet
} from 'react-icons/fa';
import { useSelector } from 'react-redux';

const Sidebar = (props) => {
    const { isOpen } = props;
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const [isAdmin, setIsAdmin] = useState(false);
    const [expandedItems, setExpandedItems] = useState({});

    // Check if user is admin
    useEffect(() => {
        if (user && user.role === "admin") {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
        }
    }, [user]);

    const toggleDropdown = (itemName) => {
        setExpandedItems(prev => ({
            ...prev,
            [itemName]: !prev[itemName]
        }));
    };

    return (
        <aside
            className={`w-[15%] z-10 float-left ${isOpen ? 'block' : 'hidden'} lg:block`}
        >
            <div
                className={`fixed left-0 h-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white transition-transform duration-300 overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:translate-x-0 w-64 rounded-r-2xl`}
            >
                {/* User Profile Section */}
                <div className="flex flex-col items-center justify-center py-6 border-b border-gray-700">
                    {isAuthenticated && user && user?.role ? (
                        <>
                            <FaUserCircle size={64} className="text-orange-400" />
                            <span className="mt-3 text-lg uppercase font-semibold">{user?.role}</span>
                            <span className="mt-2 text-xs text-gray-400">{user?.email}</span>
                        </>
                    ) : ("")}
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 p-4 space-y-2">
                    {/* Dashboard - Active */}
                    <NavItem 
                        icon={<FaHome />} 
                        name="Dashboard" 
                        path="/" 
                    />

                    {isAdmin ? (
                        <>
                            {/* Configuration Dropdown */}
                            <DropdownItem
                                icon={<FaCog />}
                                name="Configuration"
                                isExpanded={expandedItems['Configuration']}
                                onToggle={() => toggleDropdown('Configuration')}
                            >
                                <NavItem icon={<FaCalendarDay />} name="Exams" path="exams" isNested={true} />
                                <NavItem icon={<FaRegQuestionCircle />} name="Question Banks" path="questions" isNested={true} />
                            </DropdownItem>

                            {/* Online Data Dropdown */}
                            <DropdownItem
                                icon={<FaServer />}
                                name="Online Data"
                                isExpanded={expandedItems['OnlineData']}
                                onToggle={() => toggleDropdown('OnlineData')}
                            />

                            {/* RFQ Dropdown */}
                            <DropdownItem
                                icon={<FaFileAlt />}
                                name="RFQ"
                                isExpanded={expandedItems['RFQ']}
                                onToggle={() => toggleDropdown('RFQ')}
                            />

                            {/* Online Enrollment */}
                            <NavItem 
                                icon={<FaLock />} 
                                name="Online Enrollment" 
                                path="enrollment" 
                            />

                            {/* Cash Deposit Balance */}
                            <NavItem 
                                icon={<FaCalculator />} 
                                name="Cash Deposit Balance" 
                                path="deposit" 
                            />

                            {/* VAS Dropdown */}
                            <DropdownItem
                                icon={<FaWallet />}
                                name="VAS"
                                isExpanded={expandedItems['VAS']}
                                onToggle={() => toggleDropdown('VAS')}
                            />

                            {/* Reports and Analysis Dropdown */}
                            <DropdownItem
                                icon={<FaChartLine />}
                                name="Reports & Analysis"
                                isExpanded={expandedItems['Reports']}
                                onToggle={() => toggleDropdown('Reports')}
                            />

                            {/* Utility Dropdown */}
                            <DropdownItem
                                icon={<FaDesktop />}
                                name="Utility"
                                isExpanded={expandedItems['Utility']}
                                onToggle={() => toggleDropdown('Utility')}
                            />

                            {/* Claim Intimation */}
                            <NavItem 
                                icon={<FaLock />} 
                                name="Claim Intimation" 
                                path="claim-intimation" 
                            />

                            {/* Claim Submission */}
                            <NavItem 
                                icon={<FaLock />} 
                                name="Claim Submission" 
                                path="claim-submission" 
                            />

                            {/* Online Payment Status */}
                            <NavItem 
                                icon={<FaLock />} 
                                name="Online Payment Status" 
                                path="payment-status" 
                            />

                            {/* Natural Submission */}
                            <NavItem 
                                icon={<FaLock />} 
                                name="Natural Submission" 
                                path="natural-submission" 
                            />

                            {/* Students List */}
                            <NavItem 
                                icon={<FaUserGraduate />} 
                                name="Students List" 
                                path="students" 
                            />

                            {/* Profile */}
                            <NavItem 
                                icon={<FaUser />} 
                                name="Profile" 
                                path="profile" 
                            />
                        </>
                    ) : (
                        <>
                            {/* Student Menu Items */}
                            <NavItem 
                                icon={<FaCalendarDay />} 
                                name="Exams" 
                                path="exams" 
                            />
                            <NavItem 
                                icon={<FaChartLine />} 
                                name="Results" 
                                path="results" 
                            />
                            <NavItem 
                                icon={<FaUser />} 
                                name="Profile" 
                                path="profile" 
                            />
                        </>
                    )}
                </nav>
            </div>
        </aside>
    );
};

// Individual Nav Item component
const NavItem = ({ icon, name, path, isActive = false, isNested = false }) => {
    return (
        <NavLink
            to={path}
            className={({ isActive: active }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    active 
                        ? 'bg-teal-500 bg-opacity-30 text-teal-300 border-l-4 border-teal-400 font-semibold' 
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                } ${isNested ? 'ml-8 text-sm' : ''}`
            }
        >
            <div className="text-lg flex-shrink-0">{icon}</div>
            <span className="font-medium truncate">{name}</span>
        </NavLink>
    );
};

// Dropdown Item component
const DropdownItem = ({ icon, name, isExpanded, onToggle, children }) => {
    return (
        <>
            <div
                onClick={onToggle}
                className="flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-200"
            >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="text-lg flex-shrink-0">{icon}</div>
                    <span className="font-medium truncate">{name}</span>
                </div>
                <FaChevronDown 
                    className={`text-sm flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                />
            </div>
            {isExpanded && children && (
                <div className="space-y-1 mt-1">
                    {children}
                </div>
            )}
        </>
    );
};

export default Sidebar;
