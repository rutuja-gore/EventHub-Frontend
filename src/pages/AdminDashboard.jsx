
import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
    FaCalendarAlt,
    FaTicketAlt,
    FaMoneyBillWave,
    FaUsers,
    FaPlus,
    FaTrash,
    FaMapMarkerAlt,
    FaTimes
} from "react-icons/fa";

const initialEvents = [
    {
        id: "1",
        title: "Live Music Festival 2027",
        category: "Music",
        date: "2027-01-15",
        location: "Pune, Maharashtra",
        ticketPrice: 499,
        totalSeats: 200,
        availableSeats: 145,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
        description: "An unforgettable live music experience."
    },
    {
        id: "2",
        title: "Technology Innovation Summit",
        category: "Technology",
        date: "2027-02-10",
        location: "Mumbai, Maharashtra",
        ticketPrice: 799,
        totalSeats: 150,
        availableSeats: 95,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
        description: "Explore the latest technology trends."
    },
    {
        id: "3",
        title: "Creative Art Exhibition",
        category: "Art",
        date: "2027-02-20",
        location: "Pune, Maharashtra",
        ticketPrice: 199,
        totalSeats: 100,
        availableSeats: 60,
        image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900",
        description: "Discover creativity and beautiful artwork."
    },
    {
        id: "4",
        title: "Business Networking Meetup",
        category: "Business",
        date: "2027-03-05",
        location: "Mumbai, Maharashtra",
        ticketPrice: 299,
        totalSeats: 120,
        availableSeats: 80,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
        description: "Connect with business professionals."
    },
    {
        id: "5",
        title: "Electronic Music Night",
        category: "Music",
        date: "2027-03-15",
        location: "Pune, Maharashtra",
        ticketPrice: 599,
        totalSeats: 250,
        availableSeats: 180,
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900",
        description: "Enjoy an energetic night of music."
    },
    {
        id: "6",
        title: "Web Development Workshop",
        category: "Technology",
        date: "2027-03-25",
        location: "Online",
        ticketPrice: 0,
        totalSeats: 100,
        availableSeats: 75,
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        description: "Learn modern web development."
    }
];

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        date: "",
        location: "",
        ticketPrice: "",
        totalSeats: "",
        image: "",
        description: ""
    });

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const savedEvents = localStorage.getItem("demoEvents");

        if (savedEvents) {
            setEvents(JSON.parse(savedEvents));
        } else {
            localStorage.setItem("demoEvents", JSON.stringify(initialEvents));
            setEvents(initialEvents);
        }

        const savedBookings = JSON.parse(
            localStorage.getItem("demoBookings") || "[]"
        );

        setBookings(savedBookings);
    }, [user, navigate]);

    const saveEvents = (updatedEvents) => {
        setEvents(updatedEvents);
        localStorage.setItem("demoEvents", JSON.stringify(updatedEvents));
    };

    const handleCreateEvent = (e) => {
        e.preventDefault();

        const newEvent = {
            ...formData,
            id: Date.now().toString(),
            ticketPrice: Number(formData.ticketPrice),
            totalSeats: Number(formData.totalSeats),
            availableSeats: Number(formData.totalSeats)
        };

        saveEvents([...events, newEvent]);

        setFormData({
            title: "",
            category: "",
            date: "",
            location: "",
            ticketPrice: "",
            totalSeats: "",
            image: "",
            description: ""
        });

        setShowForm(false);
        alert("Event created successfully!");
    };

    const handleDeleteEvent = (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }

        const updatedEvents = events.filter(
            (event) => event.id !== id
        );

        saveEvents(updatedEvents);
    };

    const handleCancelBooking = (eventId) => {
        if (!window.confirm("Cancel this booking?")) return;

        const updatedBookings = bookings.filter(
            (booking) => booking.eventId !== eventId
        );

        setBookings(updatedBookings);
        localStorage.setItem(
            "demoBookings",
            JSON.stringify(updatedBookings)
        );
    };

    const totalRevenue = bookings.reduce(
        (total, booking) => total + Number(booking.ticketPrice || 0),
        0
    );

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-950 text-white px-4 py-10">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-gray-900 rounded-3xl p-8 md:p-10 mb-10 border border-purple-800/30 flex flex-col md:flex-row justify-between items-center gap-6">

                    <div>
                        <p className="text-purple-300 font-semibold mb-2">
                            EVENTHUB MANAGEMENT
                        </p>

                        <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
                            Admin Dashboard
                        </h1>

                        <p className="text-gray-300">
                            Manage your events and bookings in one place.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 px-6 py-4 rounded-xl font-bold transition"
                    >
                        {showForm ? <FaTimes /> : <FaPlus />}
                        {showForm ? "Close Form" : "Create New Event"}
                    </button>
                </div>

                {/* Statistics */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <FaCalendarAlt className="text-purple-400 text-2xl mb-5" />
                        <p className="text-gray-400 text-sm">Total Events</p>
                        <h2 className="text-3xl font-extrabold mt-2">
                            {events.length}
                        </h2>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <FaTicketAlt className="text-blue-400 text-2xl mb-5" />
                        <p className="text-gray-400 text-sm">Total Bookings</p>
                        <h2 className="text-3xl font-extrabold mt-2">
                            {bookings.length}
                        </h2>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <FaMoneyBillWave className="text-green-400 text-2xl mb-5" />
                        <p className="text-gray-400 text-sm">Demo Revenue</p>
                        <h2 className="text-3xl font-extrabold mt-2">
                            ₹{totalRevenue}
                        </h2>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <FaUsers className="text-orange-400 text-2xl mb-5" />
                        <p className="text-gray-400 text-sm">Available Seats</p>
                        <h2 className="text-3xl font-extrabold mt-2">
                            {events.reduce(
                                (total, event) =>
                                    total + Number(event.availableSeats || 0),
                                0
                            )}
                        </h2>
                    </div>

                </div>

                {/* Create Event Form */}
                {showForm && (
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 mb-12">

                        <h2 className="text-2xl font-bold mb-7">
                            Create New Event
                        </h2>

                        <form
                            onSubmit={handleCreateEvent}
                            className="grid sm:grid-cols-2 gap-5"
                        >

                            <input
                                required
                                placeholder="Event Title"
                                value={formData.title}
                                onChange={(e) =>
                                    setFormData({ ...formData, title: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                required
                                placeholder="Category"
                                value={formData.category}
                                onChange={(e) =>
                                    setFormData({ ...formData, category: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                required
                                type="date"
                                value={formData.date}
                                onChange={(e) =>
                                    setFormData({ ...formData, date: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                required
                                placeholder="Location"
                                value={formData.location}
                                onChange={(e) =>
                                    setFormData({ ...formData, location: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                required
                                type="number"
                                min="0"
                                placeholder="Ticket Price"
                                value={formData.ticketPrice}
                                onChange={(e) =>
                                    setFormData({ ...formData, ticketPrice: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                required
                                type="number"
                                min="1"
                                placeholder="Total Seats"
                                value={formData.totalSeats}
                                onChange={(e) =>
                                    setFormData({ ...formData, totalSeats: e.target.value })
                                }
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <input
                                placeholder="Image URL (optional)"
                                value={formData.image}
                                onChange={(e) =>
                                    setFormData({ ...formData, image: e.target.value })
                                }
                                className="sm:col-span-2 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
                            />

                            <textarea
                                required
                                placeholder="Event Description"
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                                className="sm:col-span-2 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 h-28 outline-none focus:border-purple-500"
                            />

                            <button
                                type="submit"
                                className="sm:col-span-2 bg-purple-600 hover:bg-purple-700 py-4 rounded-xl font-bold transition"
                            >
                                Publish Event
                            </button>

                        </form>
                    </div>
                )}

                {/* Events and Bookings */}
                <div className="grid lg:grid-cols-2 gap-8">

                    {/* Events */}
                    <section>
                        <h2 className="text-2xl font-bold mb-6">
                            All Events ({events.length})
                        </h2>

                        <div className="space-y-4">

                            {events.length === 0 ? (
                                <p className="bg-gray-900 p-8 rounded-xl text-gray-400">
                                    No events available.
                                </p>
                            ) : events.map((event) => (

                                <div
                                    key={event.id}
                                    className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex gap-4 items-center"
                                >

                                    {event.image && (
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-20 h-20 rounded-xl object-cover"
                                        />
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-lg truncate">
                                            {event.title}
                                        </h3>

                                        <p className="text-gray-400 text-sm mt-2">
                                            {event.category}
                                        </p>

                                        <p className="text-gray-400 text-sm mt-1">
                                            <FaMapMarkerAlt className="inline mr-2 text-purple-400" />
                                            {event.location}
                                        </p>

                                        <p className="text-purple-300 text-sm mt-1">
                                            ₹{event.ticketPrice} · {event.availableSeats} seats left
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => handleDeleteEvent(event.id)}
                                        title="Delete Event"
                                        className="bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white p-3 rounded-lg transition"
                                    >
                                        <FaTrash />
                                    </button>

                                </div>

                            ))}

                        </div>
                    </section>

                    {/* Bookings */}
                    <section>
                        <h2 className="text-2xl font-bold mb-6">
                            Booking Requests ({bookings.length})
                        </h2>

                        <div className="space-y-4">

                            {bookings.length === 0 ? (
                                <p className="bg-gray-900 p-8 rounded-xl text-gray-400">
                                    No bookings available yet.
                                </p>
                            ) : bookings.map((booking) => (

                                <div
                                    key={booking.eventId}
                                    className="bg-gray-900 border border-gray-800 rounded-xl p-6"
                                >

                                    <div className="flex justify-between items-start gap-3 mb-4">
                                        <h3 className="font-bold text-lg">
                                            {booking.title}
                                        </h3>

                                        <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold">
                                            Confirmed
                                        </span>
                                    </div>

                                    <p className="text-gray-400 text-sm mb-2">
                                        <FaCalendarAlt className="inline mr-2 text-purple-400" />
                                        {new Date(booking.date).toLocaleDateString("en-IN")}
                                    </p>

                                    <p className="text-gray-400 text-sm mb-2">
                                        <FaMapMarkerAlt className="inline mr-2 text-purple-400" />
                                        {booking.location}
                                    </p>

                                    <p className="text-gray-400 text-sm mb-5">
                                        <FaMoneyBillWave className="inline mr-2 text-purple-400" />
                                        {booking.ticketPrice === 0
                                            ? "Free"
                                            : `₹${booking.ticketPrice}`}
                                    </p>

                                    <button
                                        onClick={() => handleCancelBooking(booking.eventId)}
                                        className="text-red-400 hover:text-white hover:bg-red-600 border border-red-500/30 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                    >
                                        Cancel Booking
                                    </button>

                                </div>

                            ))}

                        </div>
                    </section>

                </div>

                <p className="text-center text-gray-600 text-xs mt-12">
                    Frontend demo only. Data is stored in your browser's local storage.
                    No real payments or server-side administration.
                </p>

            </div>
        </div>
    );
};

export default AdminDashboard;
