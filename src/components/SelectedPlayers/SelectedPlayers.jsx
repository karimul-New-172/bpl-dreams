import React from 'react';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const SelectedPlayers = ({ purchasedPlayer }) => {
    return (
        <div className='w-11/12 mx-auto space-y-3'>
            {
                purchasedPlayer.map(player => <SelectedPlayer player={player}></SelectedPlayer>)
            }
        </div>
    );
};

export default SelectedPlayers;