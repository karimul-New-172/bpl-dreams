import React from 'react';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const SelectedPlayers = ({ purchasedPlayer, removePlayer, setToggle }) => {
    return (
        <div className='w-11/12 mx-auto space-y-3'>
            {
                purchasedPlayer.map(player => <SelectedPlayer key={player.id} player={player} removePlayer={removePlayer}></SelectedPlayer>)
            }

            <button onClick={() => { setToggle(true) }} className='btn bg-[#E7FE29] font-semibold'>Add More Player</button>
        </div>
    );
};

export default SelectedPlayers;