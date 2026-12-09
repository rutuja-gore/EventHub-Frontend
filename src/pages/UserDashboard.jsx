
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaTicketAlt,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaRupeeSign,
    FaTimes
} from 'react-icons/fa';

const UserDashboard = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = () => {
        const savedBookings = JSON.parse(
            localStorage.getItem('demoBookings') || '[]'
        );

        setBookings(savedBookings);
    };

    const getPrice = (booking) => {
        return Number(
            booking.price ??
            booking.ticketPrice ??
            booking.ticket_price ??
            booking.amount ??
            0
        ) || 0;
    };

    const getQuantity = (booking) => {
        return Number(booking.quantity ?? 1) || 1;
    };

    const getTotal = (booking) => {
        const price = getPrice(booking);
        const quantity = getQuantity(booking);

        return price * quantity;
    };

    const totalAmount = bookings.reduce(
        (total, booking) => total + getTotal(booking),
        0
    );

    const totalTickets = bookings.reduce(
        (total, booking) => total + getQuantity(booking),
        0
    );

    const cancelBooking = (bookingId) => {
        const updatedBookings = bookings.filter(
            booking => booking.id !== bookingId
        );

        localStorage.setItem(
            'demoBookings',
            JSON.stringify(updatedBookings)
        );

        setBookings(updatedBookings);
    };

    return (
        <div className="max-w-7xl mx-auto py-8">

            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
                    My Dashboard
                </h1>
                <p className="text-gray-700 mt-2 font-medium">
                    Manage your event bookings and track your activity.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

                <div className="bg-white rounded-2xl p-6 shadow-md border">
                    <FaTicketAlt className="text-3xl text-purple-700 mb-4" />
                    <p className="text-gray-500">Total Bookings</p>
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        {bookings.length}
                    </h2>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border">
                    <FaCalendarAlt className="text-3xl text-blue-600 mb-4" />
                    <p className="text-gray-500">Total Tickets</p>
                    <h2 className="text-3xl font-extrabold text-white-900">
                        {totalTickets}
                    </h2>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border">
                    <FaRupeeSign className="text-3xl text-green-600 mb-4" />
                    <p className="text-gray-500">Total Amount</p>
                    <h2 className="text-3xl font-extrabold text-white-900">
                        ₹{totalAmount.toLocaleString('en-IN')}
                    </h2>
                </div>

            </div>

            <div className="mb-5">
                <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                    My Bookings
                </h2>
            </div>

            {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl shadow p-12 text-center">
                    <FaTicketAlt className="text-5xl text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800">
                        No Bookings Yet
                    </h3>
                    <p className="text-gray-500 mt-2 mb-5">
                        Explore events and book your first ticket.
                    </p>
                    <Link
                        to="/"
                        className="inline-block bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        Explore Events
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bookings.map((booking, index) => (
                        <div
                            key={booking.id ?? index}
                            className="bg-white rounded-2xl shadow-md border overflow-hidden"
                        >
                            <img
                                src={booking.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200'}
                                alt={booking.title}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {booking.title || 'Event Booking'}
                                </h3>

                                <div className="space-y-3 text-gray-600">
                                    <p className="flex items-center gap-3">
                                        <FaCalendarAlt className="text-purple-700" />
                                        {booking.date || 'Date unavailable'}
                                    </p>

                                    <p className="flex items-center gap-3">
                                        <FaMapMarkerAlt className="text-purple-700" />
                                        {booking.location || 'Location unavailable'}
                                    </p>

                                    <p>
                                        Tickets: <strong>{getQuantity(booking)}</strong>
                                    </p>

                                    <p>
                                        Ticket Price: <strong>₹{getPrice(booking)}</strong>
                                    </p>

                                    <p className="text-lg font-bold text-black">
                                        Total: ₹{getTotal(booking).toLocaleString('en-IN')}
                                    </p>
                                </div>

                                <button
                                    onClick={() => cancelBooking(booking.id)}
                                    className="mt-5 w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 py-3 rounded-lg font-semibold"
                                >
                                    <FaTimes />
                                    Cancel Booking
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default UserDashboard;
