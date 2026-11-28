import './App.css'

const SURVEY_URL = 'https://165.22.158.129/index.php/447774?newtest=Y'

function App() {
  return (
    <div className="survey-app">
      <header className="survey-header">
        <h1>Feedback Survey</h1>
        <p>We'd love to hear from you</p>
      </header>

      <div className="survey-container">
        <div className="survey-info">
          <p>
            Loading survey from: <code>{SURVEY_URL}</code>
          </p>
        </div>

        <iframe
          src={SURVEY_URL}
          title="LimeSurvey"
          className="survey-iframe"
          allow="same-origin"
        ></iframe>
      </div>
    </div>
  )
}

export default App
