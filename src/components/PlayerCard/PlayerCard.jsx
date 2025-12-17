import React, { useState } from 'react';
import userIcon from '../../assets/user-1.png'
import flagImg from '../../assets/report-1.png'
import { toast } from 'react-toastify';

const PlayerCard = ({ player, availableBalance, setAvailableBalance, purchasedPlayer, setPurchasedPlayer }) => {
    const [isSelected, setIsSelected] = useState(false)
    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.price.split('$').join('').split(',').join('').split(' USD').join(''));
        if (purchasedPlayer.length === 6){
            toast('Already 6 player selected');
            return;
        }
            if (availableBalance < playerPrice) {
                toast('Insufficient Balance');
                return;
            }
        setIsSelected(true);
        const remainingBalance = availableBalance - playerPrice;
        setAvailableBalance(remainingBalance);
        setPurchasedPlayer([...purchasedPlayer, playerData])
    }
    return (
        <div className="card bg-base-100 shadow-sm p-4 space-y-3">
            <figure>
                <img
                    src={player.player_img}
                    alt="Shoes" className='rounded-xl w-full h-[300px] object-cover' />
            </figure>
            <div className="">
                <div className='flex items-center'>
                    <img src={userIcon} alt="" />
                    <h2 className="card-title ml-3">{player.player_name}</h2>
                </div>
                <div className='flex justify-between items-center border-b border-gray-300 pb-2'>
                    <div className='flex items-center'>
                        <img src={flagImg} alt="" className='w-5 h-5' />
                        <span className='text-[#757575] ml-2'>{player.player_country}</span>
                    </div>
                    <p className='btn border-0'>{player.playing_role}</p>
                </div>
                <div className='flex justify-between items-center mt-2'>
                    <span className='font-semibold'>Rating</span>
                    <span>{player.rating}</span>
                </div>
                <div className='flex justify-between items-center mt-2'>
                    <span className='font-semibold'>{player.batting_style
                    }</span>
                    <span className='text-[#757575]'>{player.bowling_style}</span>
                </div>
                <div className="card-actions justify-between items-center mt-2">
                    <p className='font-semibold'>{player.price}</p>
                    <button disabled={isSelected} onClick={() => { handleSelected(player) }} className="btn">{isSelected ? 'Selected' : 'Choose Player'}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;