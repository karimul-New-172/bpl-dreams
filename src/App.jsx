import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'
import { Suspense } from 'react'

const fetchPlayers = async () => {
  const res = await fetch('/players.json');
  return res.json();
}
const playersPromise = fetchPlayers();
function App() {

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={
        <div className='flex justify-center items-center h-full'>
          <span className="loading loading-dots loading-xl text-success"></span>
        </div>}>
        <AvailablePlayers promise={playersPromise}></AvailablePlayers>
      </Suspense>
      <SelectedPlayers></SelectedPlayers>
    </>
  )
}

export default App
