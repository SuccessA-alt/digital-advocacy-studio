import './WelcomePage.css'

interface WelcomePageProps {
  onStart: () => void
}

export default function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="studio-welcome">
      <div className="welcome-main">
        <p className="welcome-eyebrow">DIGITAL ADVOCACY STUDIO</p>

        <h1>Ready to make a change?</h1>

        <p className="welcome-description">
          Build a structured advocacy campaign plan around an issue you care about in minutes
        </p>

        <button className="welcome-start" type="button" onClick={onStart}>
          Start your campaign
        </button>
      </div>
    </div>
  )
}