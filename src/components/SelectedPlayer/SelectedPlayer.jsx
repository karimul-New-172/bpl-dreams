import React from 'react';

const SelectedPlayer = ({player, removePlayer}) => {
    const handleRemove = () => {
        removePlayer(player)
    }
    return (
        <div className='flex justify-between items-center border-2 border-gray-300 rounded-xl p-1'>
            <div className='flex items-center gap-4'>
                <img src={player.player_img} alt="" className='w-[100px] h-[100px] object-cover rounded-xl' />
                <div>
                    <h3 className='text-xl font-semibold'>{player.player_name}</h3>
                    <p className='text-gray-400'>{player.playing_role}</p>
                </div>
            </div>
            <div>
                <img onClick={handleRemove} src="https://i.ibb.co.com/bgNzPvyg/Frame.png" alt="" />
            </div>
        </div>
    );
};

export default SelectedPlayer;