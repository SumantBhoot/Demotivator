import { useState } from 'react'
import Header from './components/Header'
import FeelingForm from './components/FeelingForm'
import PosterDisplay from './components/PosterDisplay'
import FeelingService from './services/FeelingService'
import RotatePrompt from './components/RotatePrompt'
import DarkSpinner from './components/DarkSpinner'
import './App.css'
import './Spinner.css'

function App() {
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('input') // 'input' | 'processing' | 'poster'
  const [posterData, setPosterData] = useState({ title: '', quote: '' })

  const parseMessage = (message) => {
    // Expected format: "[Theme]: [Quote]"
    const parts = message.split(':');
    if (parts.length >= 2) {
      const title = parts[0].trim();
      const quote = parts.slice(1).join(':').trim(); // Rejoin rest in case quote has colons
      return { title, quote };
    }
    // Fallback if AI didn't follow format exactly
    return { title: 'DESPAIR', quote: message };
  }

  const handleFeelingSubmit = async (feeling) => {
    setLoading(true)
    setMode('processing')

    try {
      const message = await FeelingService.sendFeeling(feeling)
      const data = parseMessage(message);
      setPosterData(data);
      
      // Delay slightly to allow "processing" state to be seen or just for effect
      setTimeout(() => {
        setMode('poster');
        setLoading(false);
      }, 500);

    } catch (error) {
      setPosterData({ title: 'FAILURE', quote: 'Even the connection gave up on you.' });
      setMode('poster');
      setLoading(false);
    }
  }

  const handleClosePoster = () => {
    setMode('input');
    setPosterData({ title: '', quote: '' });
  }

  return (
    <>
      {/* Input container - fades out when processing or poster mode */}
      <div className={`container ${mode !== 'input' ? 'fade-out' : 'fade-in'}`}>
        <Header />
        <FeelingForm onSubmit={handleFeelingSubmit} loading={loading} />
      </div>

      {/* Loading Spinner - shows when processing */}
      {mode === 'processing' && (
        <DarkSpinner />
      )}

      {/* Poster Display - fades in when mode is poster */}
      {mode === 'poster' && (
        <PosterDisplay 
          title={posterData.title} 
          quote={posterData.quote} 
          onClose={handleClosePoster} 
        />
      )}

      {/* Rotate Prompt - Visibile only on mobile landscape via CSS */}
      <div className="rotate-wrapper">
        <RotatePrompt />
      </div>
    </>
  )
}

export default App
