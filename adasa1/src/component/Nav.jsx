import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import About from './../pages/About';

export default function Nav() {
    return (
        <div>
            <>

                <nav className="navbar bg-black text-white">
                    {/* Logo */}
                    <div className='navbar-logo border-2 border-amber-50'> <p className='text-center'>عدسه </p><span className='text-amber-600'>.عالم التصوير</span></div>
                    {/* Search Bar */}
                    <div className="navbar-search">
                        <span className="search-icon">🔍</span>
                        <input type="text" placeholder="Search..." aria-label="Search" />
                    </div>
                    {/* 3 Navigation Links */}
                    <ul className="navbar-links flex flex-wrap gap-5 ">
                        <li>
                            <Link to="/home" className="nav-link active">
                                الريسيه
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="nav-link active">
                                من نحن
                            </Link>
                        </li>
                        <li>
                            <Link to="/blogs" className="nav-link active">
                                المدونه
                            </Link>
                        </li>

                    </ul>
                    {/* Action Button */}
                    <button className="Navbtn bg-amber-600 rounded-xl
                     text-amber-50 p-3">ابدا القراءه</button>
                </nav>
                {/* Script to toggle active state on click */}
            </>



        </div>
    )
}


