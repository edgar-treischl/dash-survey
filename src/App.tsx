import { useState } from 'react'
import './App.css'

const SURVEY_URL = 'https://165.22.158.129/index.php/447774?newtest=Y'

interface SurveyState {
  isLoading: boolean
  hasLoaded: boolean
}

function App() {
  const [survey, setSurvey] = useState<SurveyState>({
    isLoading: false,
    hasLoaded: false,
  })

  const handleLoadSurvey = async () => {
    setSurvey({ isLoading: true, hasLoaded: false })

    try {
      // Simulate server request or replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setSurvey({ isLoading: false, hasLoaded: true })
    } catch (error) {
      console.error('Failed to load survey:', error)
      setSurvey({ isLoading: false, hasLoaded: false })
    }
  }

  return (
    <div className="survey-app">
      <header className="survey-header">
        <h1>Feedback Survey</h1>
      </header>

      <div className="survey-container">
        {!survey.hasLoaded ? (
          <div className="survey-welcome">
            <div className="welcome-content">
              <h2>Ready to share your feedback?</h2>
              <p>Click the button below to load the survey</p>
              <button
                className={`load-button ${survey.isLoading ? 'loading' : ''}`}
                onClick={handleLoadSurvey}
                disabled={survey.isLoading}
              >
                {survey.isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Loading Survey...
                  </>
                ) : (
                  'Load Survey'
                )}
              </button>
            </div>
          </div>
        ) : (
          <iframe
            src={SURVEY_URL}
            title="LimeSurvey"
            className="survey-iframe"
            allow="same-origin"
          ></iframe>
        )}
      </div>
    </div>
  )
}

export default App
