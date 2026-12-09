
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaTicketAlt,
    FaArrowLeft
} from 'react-icons/fa';

const EventDetail = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const savedEvents = JSON.parse(
            localStorage.getItem('demoEvents') || '[]'
        );

        const defaultEvents = [
            {
                id: '1',
                title: 'Live Music Concert 2027',
                description: 'Enjoy an unforgettable evening filled with live music and entertainment.',
                category: 'Music',
                date: '2027-01-25',
                location: 'Pune, Maharashtra',
                price: 499,
                image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200'
            },
            {
                id: '2',
                title: 'Technology Summit',
                description: 'Explore the latest innovations, technology and future trends.',
                category: 'Technology',
                date: '2027-02-15',
                location: 'Mumbai, Maharashtra',
                price: 299,
                image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'
            },
            {
                id: '3',
                title: 'Art & Creativity Workshop',
                description: 'Discover your creativity and learn new artistic skills.',
                category: 'Art',
                date: '2027-03-10',
                location: 'Pune, Maharashtra',
                price: 199,
                image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200'
            }
        ];

        const allEvents = [
            ...savedEvents,
            ...defaultEvents.filter(
                item => !savedEvents.some(
                    saved => String(saved.id) === String(item.id)
                )
            )
        ];

        const selectedEvent = allEvents.find(
            item => String(item.id) === String(id)
        );

        setEvent(selectedEvent || null);
        setLoading(false);
    }, [id]);

    const handleBooking = () => {
        if (!event) return;

        const bookings = JSON.parse(
            localStorage.getItem('demoBookings') || '[]'
        );

        const booking = {
            id: Date.now(),
            eventId: event.id,
            title: event.title,
            image: event.image,
            date: event.date,
            location: event.location,
            price: Number(event.price ?? event.ticketPrice ?? event.ticket_price ?? event.amount ?? 0),
            quantity,
            totalPrice: Number(event.price ?? event.ticketPrice ?? event.ticket_price ?? event.amount ?? 0) * quantity
        };

        localStorage.setItem(
            'demoBookings',
            JSON.stringify([...bookings, booking])
        );

        setMessage('Booking confirmed successfully!');
    };

    if (loading) {
        return <p className="text-center py-20">Loading event...</p>;
    }

    if (!event) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Event Not Found
                </h2>
                <p className="text-gray-500 mb-6">
                    This event could not be found.
                </p>
                <Link to="/" className="text-purple-700 font-semibold">
                    Back to Home
                </Link>
            </div>
        );
    }

    const price = Number(
        event.price ?? event.ticketPrice ?? event.ticket_price ?? event.amount ?? 0
    );

    return (
        <div className="max-w-5xl mx-auto py-8">

            <Link
                to="/"
                className="inline-flex items-center gap-2 text-purple-700 font-semibold mb-7 hover:text-purple-900"
            >
                <FaArrowLeft /> Back to Events
            </Link>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

                <img
                    src={event.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200'}
                    alt={event.title}
                    className="w-full h-72 md:h-96 object-cover"
                />

                <div className="p-6 md:p-10">

                    <span className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
                        {event.category}
                    </span>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                        {event.title}
                    </h1>

                    <p className="text-gray-600 leading-relaxed text-lg mb-8">
                        {event.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-5 border-y py-7 mb-8">
                        <div className="flex items-center gap-3">
                            <FaCalendarAlt className="text-purple-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Event Date</p>
                                <p className="font-semibold text-gray-900">{event.date}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaMapMarkerAlt className="text-purple-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="font-semibold text-gray-900">{event.location}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

                        <div>
                            <p className="text-sm text-gray-500">Ticket Price</p>
                            <p className="text-3xl font-extrabold text-black">
                                ₹{price}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="font-semibold text-gray-700">
                                Tickets:
                            </label>

                            <input
                                type="number"
                                min="1"
                                max="10"
                                value={quantity}
                                onChange={e => setQuantity(
                                    Math.max(1, Math.min(10, Number(e.target.value) || 1))
                                )}
                                className="w-20 border border-gray-300 rounded-lg p-3 text-center"
                            />

                            <button
                                onClick={handleBooking}
                                className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                            >
                                <FaTicketAlt />
                                Book Now
                            </button>
                        </div>
                    </div>

                    {message && (
                        <div className="mt-6 rounded-xl bg-green-100 text-green-800 p-4 font-semibold">
                            {message}
                            <Link to="/dashboard" className="block underline mt-2">
                                View My Bookings
                            </Link>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default EventDetail;
