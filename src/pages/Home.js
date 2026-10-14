import React from 'react'
import Navbar from '../component/Homepage/Navbar'
import Header from '../component/Homepage/Header'
import Herosection from '../component/Homepage/Herosection'
import Howitworks from '../component/Homepage/Howitworks'
import Footer from '../component/Homepage/Footer'

function Home({ isLoggedIn, onLogout,userRole  }) {
  return (
    <div>
      
      <Navbar
        isLoggedIn={isLoggedIn}
        userRole={userRole}
        onLogout={onLogout}
      />
      <Header/>
      <Herosection/>
      <Howitworks/>
      <Footer/>
    </div>
  )
}

export default Home
