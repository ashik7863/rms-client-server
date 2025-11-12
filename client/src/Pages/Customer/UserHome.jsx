import React,{useState} from 'react';
import UserHeader from './UserHeader';
import UserMenu from './UserMenu';
import UserBanner from './UserBanner';
import Cart from './Cart';
import { IsUser } from './IsUser';
import { Helmet } from 'react-helmet-async';
const UserHome = () => {
  const [cartActive, setCartActive] = useState(false);
  let check=IsUser();
  const toggleCart = () => {
    setCartActive(!cartActive);
  };
  return (
    <>
    <Helmet>
      <title>Table Reservation</title>
    </Helmet>
    <div style={{maxHeight:'90vh',overflowY:'scroll'}}>
        <UserHeader toggleCart={toggleCart} />
        <UserBanner />
        <UserMenu />
        <Cart cartActive={cartActive} toggleCart={toggleCart} />
    </div>
    </>
  )
}

export default UserHome;