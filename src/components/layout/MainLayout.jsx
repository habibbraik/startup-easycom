import React from 'react'
import { Outlet } from 'react-router'
import LeftBar from '../../components/leftBar/LeftBar'
import TopBar from '../../components/topBar/TopBar'
import './mainLayout.css'
const MainLayout = async () => {
    // const user = await currentUser()

    return (
        <div className='app'>
            <LeftBar  />
            <div className='content'>
                {/* <TopBar /> */}
                <Outlet />
            </div>
        </div>
    )
}

export default MainLayout