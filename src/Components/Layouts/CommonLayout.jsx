import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Common/Header';
import Footer from '../Common/Footer';

function CommonLayout() {
  return (
    <div>
        <Header />
        <Outlet />
        <Footer />
    </div>
  )
}

export default CommonLayout;