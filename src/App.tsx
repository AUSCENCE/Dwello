
import './App.css'
import About from './components/about'
import Find from './components/Find'
import Location from './components/location'
import Navbar from './components/Navbar'
import ShowMe from './components/ShowMe'

function App() {

  return (
    <>
    <div
        style={{
          fontFamily: 'Montserrat, sans-serif',
        }}>
      <div 
        className='px-16'
        style={{
          backgroundColor: '#FEF7F2',
        }}
      >
        <Navbar />
        <Find />
      </div>

      <div className='flex justify-center'>
        <Location/>
      </div>
      <div className='px-16'>
        <ShowMe/>
      </div>
      <div>
        <About/>
      </div>
    </div>
      
    </>
  )
}

export default App
