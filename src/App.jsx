import logo from './assets/ccs-logo.svg'
import './App.css'

function App() {
  return (
    <div style={{
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <img src={logo} alt="CCS Logo" style={{ maxWidth: '80%', height: 'auto' }} />
      <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#333' }}>Coming soon...</p>
    </div>
  )
}

export default App
