import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import roomA from '../assets/room1.png';
import roomB from '../assets/room3.png';
import roomC from '../assets/room.png';

const sampleRooms = [
    { id: '1', title: 'Hotel Bedroom Suites', price: 'Rs. 8,90,000', img: roomA, desc: 'Spacious suite with free Wi-Fi and city view.' },
    { id: '2', title: 'Hotel Bedroom Suites', price: 'Rs. 7,50,000', img: roomB, desc: 'Elegant suite with king bed and modern amenities.' },
    { id: '3', title: 'Hotel Bedroom Suites', price: 'Rs. 5,50,000', img: roomC, desc: 'Cozy suite perfect for couples and small families.' },
];

export default function BooksPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const roomId = searchParams.get('roomId');
    const room = sampleRooms.find(r => r.id === roomId);

    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');
    const [cost, setCost] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCalculate = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('http://localhost:5000/api/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    arrival_date: arrival,
                    departure_date: departure,
                    room_id: roomId,
                    user_id: 1
                })
            });
            const data = await res.json();
            if (data.success) {
                setCost(data.total_cost);
            } else {
                setError(data.message || 'Booking failed');
                setCost(null);
            }
        } catch (e) {
            setError('Network error. Please try again.');
            setCost(null);
        }
        setLoading(false);
    };

    const handlePaymentFormClick = () => {
        if (!loading && arrival && departure && cost === null) {
            handleCalculate();
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(120deg, #f8fafc 0%, #e0e7ff 100%)'
        }}>
            <div style={{
                background: '#fff',
                borderRadius: 16,
                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                padding: '40px 32px',
                maxWidth: 900,
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                gap: 32
            }}>
                {/* Room Details Side */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRight: '1px solid #e5e7eb',
                    paddingRight: 32
                }}>
                    {room && (
                        <>
                            <img src={room.img} alt={room.title} style={{ width: 420, borderRadius: 12, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }} />
                            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#1e293b', textAlign: 'center' }}>{room.title}</h3>
                            <div style={{ fontSize: 16, color: '#475569', marginBottom: 8, textAlign: 'center' }}>{room.desc}</div>
                            <div style={{ fontSize: 18, fontWeight: 600, color: '#cc9c50ff', marginBottom: 8 }}>{room.price}</div>
                        </>
                    )}
                </div>
                {/* Booking Form Side */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24
                }}>
                    <h2 style={{
                        fontSize: 28,
                        fontWeight: 700,
                        marginBottom: 8,
                        textAlign: 'center',
                        color: '#1e293b'
                    }}>Book Your Room</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <label style={{ fontWeight: 500, color: '#334155' }}>
                            Arrival Date
                            <input
                                type="date"
                                value={arrival}
                                onChange={e => setArrival(e.target.value)}
                                style={{
                                    marginTop: 6,
                                    padding: '10px 12px',
                                    borderRadius: 8,
                                    border: '1px solid #cbd5e1',
                                    fontSize: 16,
                                    width: '100%',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </label>
                        <label style={{ fontWeight: 500, color: '#334155' }}>
                            Departure Date
                            <input
                                type="date"
                                value={departure}
                                onChange={e => setDeparture(e.target.value)}
                                style={{
                                    marginTop: 6,
                                    padding: '10px 12px',
                                    borderRadius: 8,
                                    border: '1px solid #cbd5e1',
                                    fontSize: 16,
                                    width: '100%',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </label>
                    </div>
                    <button
                        onClick={handleCalculate}
                        disabled={loading || !arrival || !departure}
                        style={{
                            padding: '12px 0',
                            borderRadius: 8,
                            border: 'none',
                            background: loading ? '#94a3b8' : '#fbbf5e',
                            color: '#fff',
                            fontWeight: 600,
                            fontSize: 18,
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s'
                        }}
                    >
                        {loading ? 'Calculating...' : 'Calculate Cost'}
                    </button>
                    {error && (
                        <div style={{
                            color: '#ef4444',
                            background: '#fee2e2',
                            borderRadius: 6,
                            padding: '8px 12px',
                            fontSize: 15,
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}
                    <form
                            style={{
                                background: '#f1f5f9',
                                borderRadius: 8,
                                padding: '16px',
                                textAlign: 'center',
                                marginTop: 8,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 16,
                                opacity: error ? 0.6 : 1
                            }}
                            onClick={handlePaymentFormClick}
                            onFocusCapture={handlePaymentFormClick}
                            onSubmit={e => {
                                e.preventDefault();
                                if (cost === null) {
                                    return;
                                }
                                alert('Payment processed!');
                            }}
                        >
                            <p style={{ fontSize: 20, fontWeight: 600, color: '#0f172a', marginBottom: 10 }}>
                                Total Cost: <span style={{ color: '#2563eb' }}>{cost !== null ? cost : '--'}</span>
                            </p>
                            <label style={{ fontWeight: 500, color: '#334155', textAlign: 'left' }}>
                                Amount (auto)
                                <input
                                    type="text"
                                    readOnly
                                    value={cost !== null ? String(cost) : ''}
                                    placeholder="Click here after selecting dates to auto-fill amount"
                                    style={{
                                        marginTop: 6,
                                        padding: '10px 12px',
                                        borderRadius: 8,
                                        border: '1px solid #cbd5e1',
                                        fontSize: 16,
                                        width: '100%',
                                        boxSizing: 'border-box',
                                        background: '#e2e8f0'
                                    }}
                                />
                            </label>
                            <label style={{ fontWeight: 500, color: '#334155', textAlign: 'left' }}>
                                Card Number
                                <input
                                    type="text"
                                    required
                                    maxLength={16}
                                    pattern="\\d{16}"
                                    placeholder="1234 5678 9012 3456"
                                    style={{
                                        marginTop: 6,
                                        padding: '10px 12px',
                                        borderRadius: 8,
                                        border: '1px solid #cbd5e1',
                                        fontSize: 16,
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </label>
                            <label style={{ fontWeight: 500, color: '#334155', textAlign: 'left' }}>
                                Expiry Date
                                <input
                                    type="text"
                                    required
                                    maxLength={5}
                                    pattern="\\d{2}/\\d{2}"
                                    placeholder="MM/YY"
                                    style={{
                                        marginTop: 6,
                                        padding: '10px 12px',
                                        borderRadius: 8,
                                        border: '1px solid #cbd5e1',
                                        fontSize: 16,
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </label>
                            <label style={{ fontWeight: 500, color: '#334155', textAlign: 'left' }}>
                                CVC
                                <input
                                    type="text"
                                    required
                                    maxLength={3}
                                    pattern="\\d{3}"
                                    placeholder="123"
                                    style={{
                                        marginTop: 6,
                                        padding: '10px 12px',
                                        borderRadius: 8,
                                        border: '1px solid #cbd5e1',
                                        fontSize: 16,
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </label>
                            <button
                                type="submit"
                                disabled={cost === null || !!error}
                                style={{
                                    padding: '10px 0',
                                    borderRadius: 8,
                                    border: 'none',
                                    background: cost === null || !!error ? '#94a3b8' : '#10b981',
                                    color: '#fff',
                                    fontWeight: 600,
                                    fontSize: 17,
                                    cursor: cost === null || !!error ? 'not-allowed' : 'pointer',
                                    width: '100%',
                                    marginTop: 8
                                }}
                            >
                                Pay Now
                            </button>
                            <button
                                type="button"
                                style={{
                                    padding: '10px 0',
                                    borderRadius: 8,
                                    border: 'none',
                                    background: '#64748b',
                                    color: '#fff',
                                    fontWeight: 600,
                                    fontSize: 17,
                                    cursor: 'pointer',
                                    width: '100%',
                                    marginTop: 8
                                }}
                                onClick={() => navigate('/')}
                            >
                                Go Back
                            </button>
                        </form>
                </div>
            </div>
        </div>
    );
}