import { useState } from 'react'

export default function AskCtrlgraph() {
  const [showCode, setShowCode] = useState(true)

  return (
    <section id="inquiry-agent" className="band-green">
      <div className="wrap">
        <div className="askgrid">
          <div>
            <p className="eyebrow">A separate interface, for non-technical users</p>
            <h2>The same map, for the person who never opens the code</h2>
            <p className="body">
              Engineering works inside a code-native view of everything CTRLgraph maps. Business
              users — audit and compliance teams — don't need that; they need a question box. Ask
              how a process works, in plain English, and CTRLgraph checks it against every control
              already mapped, stitches together whichever ones overlap, and hands back one tailored answer.
            </p>
            <p className="caveat">
              Every answer is marked unvetted until compliance or audit signs off. It closes the
              wait for a first draft, not the review.
            </p>
          </div>

          <div className="mock-frame">
            <div className="mock">
              <div className="mock-bar">
                <span className="app">CTRLgraph — Ask a question</span>
                <span className="badge-draft">Draft · not yet reviewed</span>
              </div>
              <div className="mock-body">
                <div className="mock-q">
                  <span className="k">Question asked</span>
                  <p>
                    "How does our system handle a user's request to delete their data across all
                    systems, including backups, and what retention period applies?"
                  </p>
                </div>

                <p className="mock-label">OVERLAPPING CONTROLS FOUND</p>
                <div className="mock-chips">
                  <span>Data Deletion Workflow · 92% match</span>
                  <span>Backup Retention Policy · 74% match</span>
                </div>

                <p className="mock-label">TAILORED ANSWER</p>
                <p className="mock-answer">
                  Upon a verified deletion request, the system removes the user's data from primary
                  storage within 24 hours and flags associated backups for erasure at the next
                  scheduled purge, in line with the documented 30-day backup retention window.
                </p>

                {showCode && (
                  <>
                    <p className="mock-label">CODE ANNOTATIONS</p>
                    <div className="mock-code">
                      consent_check.sql → delete_user_record() → backup_purge.cron (retention = 30d)
                    </div>
                  </>
                )}

                <div className="mock-toggle">
                  <label>
                    <input
                      type="checkbox"
                      checked={showCode}
                      onChange={e => setShowCode(e.target.checked)}
                    />
                    Include code annotations
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
