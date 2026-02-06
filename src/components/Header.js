
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { logout } from '../redux/actions/authActions';
import { FaBars, FaTimes, FaBell } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Header = (props) => {
    const { toggle, isOpen } = props;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [userName, setUserName] = useState();

    const handleProfileClick = () => {
        navigate('profile'); // Navigate to profile update page
        setDropdownOpen(false); // Close dropdown
    };

    const handleLogout = async () => {
        // Implement logout logic here
        const response = await dispatch(logout());
        if (response) {
            navigate('/login')
        }
        setDropdownOpen(false);
    };



    // Extract initials from the logged-in user's name
    const getInitials = (name) => {
        const nameParts = name?.split(' ');
        return nameParts?.map(part => part[0]).join('').toUpperCase();
    };

    //useEffect
    useEffect(() => {
        const loggedInUser = user?.name; // Replace with your actual logic to get the current user
        const initials = getInitials(loggedInUser);
        setUserName(initials);
    }, [user])

    return (
        <header className="col-span-full flex justify-between items-center sticky top-0 p-4 text-white bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg border-b border-gray-700 z-40">
            <div className=" lg:hidden">
                <button onClick={toggle} className="p-2 focus:outline-none">
                    {
                        isOpen ? (
                            <FaTimes className="text-2xl" />
                        ) : (
                            <FaBars className="text-2xl" />
                        )
                    }
                </button>
            </div>

            {/* Left Logo */}
            <div
                className="flex items-center text-sm font-bold p-2 rounded cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => navigate('/')}
            >
                <img src={logo} alt="logo" className="mr-3 rounded" width={32} />
                <h2 className="text-lg font-semibold">Dashboard</h2>
            </div>

            {/* Right Profile Section */}
            <div className="relative flex items-center space-x-6">
                <span className='cursor-pointer hover:text-orange-400 transition-colors text-xl'><FaBell /></span>
                <span className='text-sm font-medium'>Welcome {user.name.toUpperCase()}</span>
                <div className="flex items-center space-x-3">
                    <span
                        className="flex items-center justify-center w-8 h-8 bg-orange-500 font-bold text-white rounded-full text-sm"
                    >
                        {userName}
                    </span>
                    <span
                        className='cursor-pointer hover:text-orange-400 transition-colors'
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        {dropdownOpen ? (
                            <i className="fa fa-caret-up fa-lg"></i>
                        ) : (
                            <i className="fa fa-caret-down fa-lg"></i>
                        )}
                    </span>
                </div>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white text-gray-900 rounded-lg shadow-xl border border-gray-200 z-50">
                        <div
                            className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-200 transition-colors font-medium"
                            onClick={handleProfileClick}
                        >
                            My Profile
                        </div>
                        <div
                            className="px-4 py-3 hover:bg-red-50 cursor-pointer text-red-600 font-medium transition-colors"
                            onClick={handleLogout}
                        >
                            Logout
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
