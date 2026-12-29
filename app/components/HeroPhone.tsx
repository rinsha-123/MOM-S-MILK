function HeroPhone() {
  return (
    <div className="hero-phone">
      <div className="mockup-phone">
        <div className="mockup-screen">

          {/* Status bar */}
          <div className="mockup-status">
            <span>9:41</span>
            <span>● ▰</span>
          </div>

          {/* Camera notch */}
          <div className="mockup-notch"></div>

          {/* Header */}
          <div className="mockup-header">
            <small>Today, Nov 1</small>
            <h3>Emma's Day</h3>
          </div>

          {/* Activity buttons */}
          <div className="mockup-actions">
            <span className="feed">◉ Feed</span>
            <span className="diaper">♧ Diaper</span>
            <span className="sleep">☾ Sleep</span>
          </div>

          {/* Summary */}
          <h4 className="mockup-heading">Today's Summary</h4>

          <div className="mockup-summary">
            <div>
              <span className="pink-icon">◉</span>
              <strong>6</strong>
              <small>Feeds</small>
            </div>

            <div>
              <span className="blue-icon">♧</span>
              <strong>8</strong>
              <small>Diapers</small>
            </div>

            <div>
              <span className="purple-icon">☾</span>
              <strong>12h</strong>
              <small>Sleep</small>
            </div>
          </div>

          {/* Timeline */}
          <div className="mockup-timeline-title">
            <h4>Activity Timeline</h4>
            <small>View all</small>
          </div>

          <div className="mockup-activity">
            <span className="activity-icon pink-icon">◉</span>
            <div>
              <strong>Feeding - Right Side</strong>
              <small>15 minutes • 2:30 PM</small>
            </div>
            <span className="check">✓</span>
          </div>

          <div className="mockup-activity">
            <span className="activity-icon blue-icon">♧</span>
            <div>
              <strong>Diaper Change - Wet</strong>
              <small>1:45 PM</small>
            </div>
            <span className="check">✓</span>
          </div>

          <div className="mockup-activity">
            <span className="activity-icon purple-icon">☾</span>
            <div>
              <strong>Nap Time</strong>
              <small>2 hours • 12:00 PM</small>
            </div>
            <span className="check">✓</span>
          </div>

          <div className="mockup-activity">
            <span className="activity-icon pink-icon">◉</span>
            <div>
              <strong>Feeding - Left Side</strong>
              <small>11:30 AM</small>
            </div>
            <span className="check">✓</span>
          </div>

        </div>
      </div>

      {/* Floating badges */}
      <div className="mockup-live">
        <span>🟢 LIVE</span>
        <strong>24/7</strong>
      </div>

      <div className="mockup-saved">
        <small>SAVED</small>
        <strong>2h/day</strong>
      </div>
    </div>
  );
}
export default HeroPhone;