import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';


const AvailablePlayers = ({ promise, availableBalance, setAvailableBalance, purchasedPlayer, setPurchasedPlayer }) => {
    const players = use(promise);
    return (
        <div className='w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                players.map(player => <PlayerCard key={player.id} player={player} availableBalance={availableBalance}setAvailableBalance={setAvailableBalance} purchasedPlayer={purchasedPlayer} setPurchasedPlayer={setPurchasedPlayer}></PlayerCard>)
            }
        </div>
    );
};

export default AvailablePlayers;