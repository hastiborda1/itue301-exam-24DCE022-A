export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  const stages = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
  const currentIndex = status === 'cancelled' ? -1 : stages.indexOf(status);

  return (
    <article className="parcel-card glass-card">
      <div className="parcel-card-top">
        <div><span className="tracking-label">Tracking ID</span><strong className="tracking-id">{trackingId}</strong></div>
        <span className={`status-badge status-${status}`}><i />{status === 'in-transit' ? 'In transit' : status.replaceAll('-', ' ')}</span>
      </div>
      <div className="parcel-main"><div className="route-visual"><span className="route-dot start" /><span className="route-line" /><span className="route-dot end" /></div><div className="route-copy"><span>Destination</span><strong>{destinationCity}</strong></div></div>
      {status !== 'cancelled' && (
        <div className="tracking-timeline" aria-label="Parcel tracking timeline">
          {stages.map((stage, index) => (
            <div className={`timeline-step ${index <= currentIndex ? 'complete' : ''} ${index === currentIndex ? 'current' : ''}`} key={stage}><span className="timeline-node" /><span className="timeline-name">{stage === 'in-transit' ? 'In transit' : stage === 'out-for-delivery' ? 'Out for delivery' : stage}</span></div>
          ))}
        </div>
      )}
      <div className="parcel-details"><div><span>Weight</span><strong>{weightKg} kg</strong></div><div><span>Service</span><strong>{serviceType === 'express' ? 'Express' : 'Standard'}</strong></div><div><span>Charge</span><strong>₹{charge}</strong></div></div>
      {serviceType === 'express' && <span className="express-badge">EXPRESS</span>}
      {status === 'booked' && <button className="cancel-button" type="button" onClick={() => onCancel(trackingId)}>Cancel shipment</button>}
    </article>
  );
}
