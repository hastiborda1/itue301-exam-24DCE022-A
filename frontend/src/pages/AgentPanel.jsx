export default function AgentPanel() {
  return (
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Operations console</span>
          <h1>Agent control center</h1>
          <p>Monitor network activity and parcel status updates.</p>
        </div>
        <span className="live-chip">
          <i /> Network live
        </span>
      </header>
      <section className="agent-grid">
        <article className="content-card agent-status-card">
          <div className="agent-orb">
            <span>⌁</span>
          </div>
          <span className="eyebrow">Status command</span>
          <h2>Ready for operations</h2>
          <p>
            The status update workspace is prepared for agent workflows.
          </p>
          <button
            className="primary-button"
            type="button"
            disabled
          >
            Awaiting status tools
          </button>
        </article>
        <aside className="content-card system-card">
          <div className="toolbar">
            <div>
              <h2>System status</h2>
            </div>
            <span className="live-chip">
              <i /> Online
            </span>
          </div>
          <div className="system-row">
            <span>API gateway</span>
            <strong className="online">Operational</strong>
          </div>
          <div className="system-row">
            <span>Database</span>
            <strong className="online">Operational</strong>
          </div>
          <div className="system-row">
            <span>Notifications</span>
            <strong className="online">Listening</strong>
          </div>
        </aside>
      </section>
    </main>
  );
}
