import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [trackingId, setTrackingId] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { token } = useAuth();
  const estimatedCharge = Math.round((50 + 20 * Number(weightKg)) * (serviceType === 'express' ? 1.5 : 1));

  async function handleSubmit(event) {
    event.preventDefault(); setError(''); setTrackingId(''); setSubmitting(true);
    try {
      const response = await fetch('http://localhost:5001/api/v1/parcels', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ originHubId, destinationCity, weightKg: Number(weightKg), serviceType })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Booking failed');
      setTrackingId(data.trackingId);
    } catch (requestError) { setError(requestError.message); }
    finally { setSubmitting(false); }
  }

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">New shipment</span>
          <h1>Book a parcel</h1>
          <p>Create a shipment and generate a live tracking ID.</p>
        </div>
        <span className="live-chip"><i /> Network live</span>
      </header>
      <div className="booking-grid">
        <section className="content-card booking-form-card">
          {trackingId && (
            <div className="success-banner">
              <span>✓</span>
              <div>
                <small>Shipment confirmed</small>
                <strong>{trackingId}</strong>
              </div>
            </div>
          )}
          {error && <div className="alert alert-error">{error}</div>}
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <div className="section-number">01</div>
              <div>
                <h3>Pickup information</h3>
                <p>Select the operational origin hub.</p>
              </div>
            </div>
            <label>
              Origin Hub ID
              <div className="input-wrap">
                <span>⌂</span>
                <input
                  value={originHubId}
                  onChange={(event) => setOriginHubId(event.target.value)}
                  placeholder="Paste hub ID"
                  required
                />
              </div>
            </label>
            <div className="form-section">
              <div className="section-number">02</div>
              <div>
                <h3>Delivery information</h3>
                <p>Enter destination and parcel details.</p>
              </div>
            </div>
            <label>
              Destination city
              <div className="input-wrap">
                <span>⌖</span>
                <input
                  value={destinationCity}
                  onChange={(event) => setDestinationCity(event.target.value)}
                  placeholder="e.g. Chennai"
                  required
                />
              </div>
            </label>
            <div className="form-section">
              <div className="section-number">03</div>
              <div><h3>Parcel details</h3><p>Set weight and preferred service level.</p></div>
            </div>
            <div className="field-grid">
              <label>
                Weight (kg)
                <div className="input-wrap">
                  <span>◆</span>
                  <input
                    type="number"
                    min="0.1"
                    max="30"
                    step="0.1"
                    value={weightKg}
                    onChange={(event) => setWeightKg(event.target.value)}
                    required
                  />
                </div>
              </label>
            </div>
            <label>
              Service type
              <div className="service-options">
                <button
                  type="button"
                  className={serviceType === 'standard' ? 'selected' : ''}
                  onClick={() => setServiceType('standard')}
                >
                  <span>○</span>
                  <div>
                    <strong>Standard</strong>
                    <small>Balanced delivery</small>
                  </div>
                </button>
                <button
                  type="button"
                  className={serviceType === 'express' ? 'selected' : ''}
                  onClick={() => setServiceType('express')}
                >
                  <span>⚡</span>
                  <div>
                    <strong>Express</strong>
                    <small>Priority network</small>
                  </div>
                </button>
              </div>
            </label>
            <button
              className="primary-button full-button"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Creating shipment...' : 'Confirm & book'} <span>→</span>
            </button>
          </form>
        </section>
        <aside className="quote-card glass-card">
          <span className="eyebrow">Live quote</span>
          <div className="quote-amount">
            <small>Estimated charge</small>
            <strong>₹{estimatedCharge}</strong>
          </div>
          <div className="quote-details">
            <div>
              <span>Base rate</span>
              <strong>₹50</strong>
            </div>
            <div>
              <span>Weight</span>
              <strong>{weightKg || 0} kg</strong>
            </div>
            <div>
              <span>Service</span>
              <strong>{serviceType}</strong>
            </div>
          </div>
          <div className="quote-progress">
            <span style={{ width: serviceType === 'express' ? '82%' : '58%' }} />
          </div>
          <p>{serviceType === 'express' ? 'Priority handling enabled' : 'Standard handling enabled'}</p>
        </aside>
      </div>
    </main>
  );
}
