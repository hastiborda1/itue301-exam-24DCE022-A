import { useEffect, useState } from 'react';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const { token, logout } = useAuth();

  useEffect(() => {
    async function fetchParcels() {
      setLoading(true); setError('');
      try {
        const response = await fetch('http://localhost:5001/api/v1/parcels/my', { headers: { Authorization: `Bearer ${token}` } });
        const data = await response.json();
        if (response.status === 401) { logout(); return; }
        if (!response.ok) throw new Error(data.error || 'Could not load parcels');
        setParcels(data);
      } catch (requestError) { setError(requestError.message || 'Could not load parcels'); }
      finally { setLoading(false); }
    }
    fetchParcels();
  }, [token, logout]);

  async function cancelParcel(trackingId) {
    const parcel = parcels.find((item) => item.trackingId === trackingId); if (!parcel) return;
    try {
      const response = await fetch(`http://localhost:5001/api/v1/parcels/${parcel._id}/cancel`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } });
      const data = await response.json();
      if (response.status === 401) { logout(); return; }
      if (!response.ok) throw new Error(data.error || 'Cancellation failed');
      setParcels((current) => current.map((item) => item._id === data._id ? data : item));
    } catch (requestError) { setError(requestError.message); }
  }

  const visibleParcels = filter === 'all' ? parcels : parcels.filter((parcel) => parcel.status === filter);
  const delivered = parcels.filter((item) => item.status === 'delivered').length;
  const active = parcels.filter((item) => ['booked', 'in-transit', 'out-for-delivery'].includes(item.status)).length;

  return (
    <main className="page">
      <header className="page-header"><div><span className="eyebrow">Shipment workspace</span><h1>My parcels</h1><p>Track every shipment and manage active deliveries.</p></div><span className="live-chip"><i /> Synced live</span></header>
      <section className="stats-grid"><article className="stat-card"><span className="stat-icon blue">◇</span><div><span>Total shipments</span><strong>{parcels.length}</strong></div></article><article className="stat-card"><span className="stat-icon mint">↗</span><div><span>In active network</span><strong>{active}</strong></div></article><article className="stat-card"><span className="stat-icon purple">✓</span><div><span>Delivered</span><strong>{delivered}</strong></div></article></section>
      <section className="parcel-section"><div className="toolbar"><div><h2>Shipment activity</h2><span>{visibleParcels.length} results</span></div><label className="filter-control"><span>Filter</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option><option value="booked">Booked</option><option value="in-transit">In Transit</option><option value="out-for-delivery">Out for Delivery</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></label></div>
        {loading && <div className="loading-state"><div className="spinner" /><strong>Syncing shipments</strong><span>Fetching your latest logistics activity</span></div>}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && visibleParcels.length === 0 && <div className="empty-state"><span className="empty-icon">◇</span><h3>No parcels found</h3><p>Try another status or book a new shipment.</p></div>}
        <div className="parcel-grid">{visibleParcels.map((parcel) => <ParcelCard key={parcel._id} trackingId={parcel.trackingId} destinationCity={parcel.destinationCity} weightKg={parcel.weightKg} serviceType={parcel.serviceType} status={parcel.status} charge={parcel.charge} onCancel={cancelParcel} />)}</div>
      </section>
    </main>
  );
}
