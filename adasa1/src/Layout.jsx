import React from 'react'
import Footer from './component/Footer';
import { Outlet } from 'react-router-dom';
import Nav from './component/Nav';





export default function Layout() {
    return (
        <div>
            <Nav></Nav>
            <div className='container mx-auto p-3'>   <Outlet></Outlet></div>
            <Footer></Footer>
        </div>
    )
}
