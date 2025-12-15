import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'
import { Suspense, useState } from 'react'
import { ToastContainer } from 'react-toastify'

const fetchPlayers = async () => {
  const res = await fetch('/players.json');
  return res.json();
}
const playersPromise = fetchPlayers();
function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(600000)
  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className='w-11/12 mx-auto flex justify-between items-center py-4'>
        <h1 className='text-3xl font-semibold'>Available Players</h1>
        <div>
          <button onClick={() => { setToggle(true) }} className={`btn rounded-l-xl rounded-r-none border-r-0 ${toggle ? 'bg-[#E7FE29]' : ''}`}>Available</button>
          <button onClick={() => { setToggle(false) }} className={`btn rounded-r-xl rounded-l-none border-l-0 ${toggle === false ? 'bg-[#E7FE29]' : ''} `}>Selected <span>(0)</span></button>
        </div>
      </div>
      {
        toggle ? <Suspense fallback={
          <div className='flex justify-center items-center h-full'>
            <span className="loading loading-dots loading-xl text-success"></span>
          </div>}>
          <AvailablePlayers promise={playersPromise} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance}></AvailablePlayers>
        </Suspense> : <SelectedPlayers></SelectedPlayers>
      }
      <ToastContainer />
    </>
  )
}

export default App
