import React from 'react';
import logo from '../../assets/logo.png'
import dollar from '../../assets/dollar-1.png'

const Navbar = ({availableBalance}) => {
    return (
        <div className="navbar w-11/12 mx-auto">
            <div className="flex-1">
                <a className="">
                    <img src={logo} alt="" className='w-[60px] h-[60px]' />
                </a>
            </div>
            <div className="flex">
                <span className='mr-1'>{availableBalance}</span>
                <span className='mr-1'>Coin</span>
                <img src={dollar} alt="" />
            </div>
        </div>
    );
};

export default Navbar;