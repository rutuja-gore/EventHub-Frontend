
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaSearch,
    FaArrowRight,
    FaTicketAlt,
    FaMusic,
    FaLaptopCode,
    FaPalette,
    FaBriefcase,
    FaStar
} from 'react-icons/fa';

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

const categoryList = [
    { name: 'All Events', icon: <FaTicketAlt /> },
    { name: 'Music', icon: <FaMusic /> },
    { name: 'Technology', icon: <FaLaptopCode /> },
    { name: 'Art', icon: <FaPalette /> },
    { name: 'Business', icon: <FaBriefcase /> }
];

const getEventPrice = (event) => {
    const possiblePrices = [
        event.price,
        event.ticketPrice,
        event.ticket_price,
        event.amount,
        event.ticketAmount
    ];

    const price = possiblePrices.find(
        value => value !== undefined && value !== null && value !== ''
    );

    return price === undefined ? 'Price unavailable' : `₹${price}`;
};

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All Events');

    useEffect(() => {
        const loadEvents = () => {
            const savedEvents = JSON.parse(
                localStorage.getItem('demoEvents') || '[]'
            );

            const mergedEvents = [
                ...savedEvents,
                ...defaultEvents.filter(
                    defaultEvent =>
                        !savedEvents.some(
                            savedEvent =>
                                String(savedEvent.id) === String(defaultEvent.id)
                        )
                )
            ];

            setEvents(mergedEvents);
        };

        loadEvents();

        window.addEventListener('storage', loadEvents);
        return () => window.removeEventListener('storage', loadEvents);
    }, []);

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            const matchesSearch =
                event.title?.toLowerCase().includes(search.toLowerCase()) ||
                event.location?.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === 'All Events' || event.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [events, search, category]);

    const formatDate = (date) => {
        if (!date) return 'Date to be announced';

        const parsedDate = new Date(date);
        if (Number.isNaN(parsedDate.getTime())) return date;

        return parsedDate.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="bg-white min-h-screen">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-6 py-16 md:px-14 md:py-24 text-white shadow-2xl">

                <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-purple-500 opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-500 opacity-20 blur-3xl"></div>

                <div className="relative z-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-purple-200 mb-7">
                        <FaStar className="text-yellow-400" />
                        Discover Experiences That Matter
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                        Find Your Next
                        <span className="block text-purple-300">
                            Unforgettable Event.
                        </span>
                    </h1>

                    <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mb-9">
                        Explore concerts, workshops, technology events and
                        exclusive experiences. Discover something exciting
                        happening around you.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 max-w-2xl rounded-2xl bg-white p-3 shadow-xl">
                        <div className="flex flex-1 items-center gap-3 px-3">
                            <FaSearch className="text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search events or locations..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full py-3 text-gray-900 outline-none placeholder:text-gray-400"
                            />
                        </div>

                        <button
                            onClick={() => document.getElementById('events-section')?.scrollIntoView({ behavior: 'smooth' })}
                            className="rounded-xl bg-purple-700 px-7 py-3 font-semibold text-white hover:bg-purple-800 transition"
                        >
                            Explore Events
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-8 mt-10 text-sm text-gray-300">
                        <div>
                            <p className="text-2xl font-bold text-white">Explore</p>
                            <p>Unique experiences</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">Discover</p>
                            <p>Events near you</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">Enjoy</p>
                            <p>Memorable moments</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORY SECTION */}
            <section className="py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-purple-700 mb-2">
                            Browse by interest
                        </p>
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Explore Categories
                        </h2>
                    </div>
                    <p className="text-gray-500">
                        Find events that match your interests.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    {categoryList.map(item => (
                        <button
                            key={item.name}
                            onClick={() => setCategory(item.name)}
                            className={`flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition-all duration-200 ${
                                category === item.name
                                    ? 'bg-purple-700 text-white shadow-lg shadow-purple-200'
                                    : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-800'
                            }`}
                        >
                            {item.icon}
                            {item.name}
                        </button>
                    ))}
                </div>
            </section>

            {/* EVENTS SECTION */}
            <section id="events-section" className="pb-16">
                <div className="flex items-end justify-between mb-7 gap-4">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-purple-700 mb-2">
                            Don't miss out
                        </p>
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Upcoming Events
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Discover and book your next experience.
                        </p>
                    </div>

                    <span className="hidden sm:inline-flex rounded-full bg-purple-50 px-4 py-2 text-sm font-bold text-purple-800">
                        {filteredEvents.length} Events
                    </span>
                </div>

                {filteredEvents.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 py-16 text-center">
                        <FaSearch className="mx-auto text-4xl text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-800">
                            No events found
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Try another search or category.
                        </p>
                        <button
                            onClick={() => {
                                setSearch('');
                                setCategory('All Events');
                            }}
                            className="mt-5 text-purple-700 font-semibold hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredEvents.map(event => (
                            <article
                                key={event.id}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="relative h-56 overflow-hidden bg-gray-100">
                                    <img
                                        src={event.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200'}
                                        alt={event.title}
                                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />

                                    <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-xs font-bold text-purple-800 shadow">
                                        {event.category}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-800 transition line-clamp-1">
                                        {event.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-gray-500 line-clamp-2 min-h-10">
                                        {event.description}
                                    </p>

                                    <div className="mt-5 space-y-3 border-b border-gray-100 pb-5">
                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <FaCalendarAlt className="text-purple-700" />
                                            {formatDate(event.date)}
                                        </div>

                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <FaMapMarkerAlt className="text-purple-700" />
                                            {event.location}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-5">
                                        <div>
                                            <p className="text-xs font-medium text-gray-500">
                                                Ticket Price
                                            </p>
                                            <p className="text-2xl font-extrabold text-black">
                                                {getEventPrice(event)}
                                            </p>
                                        </div>

                                        <Link
                                            to={`/events/${event.id}`}
                                            className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-3 text-sm font-bold text-white hover:bg-purple-800 transition shadow-md"
                                        >
                                            View Details
                                            <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* CALL TO ACTION */}
            <section className="mb-10 rounded-3xl bg-gradient-to-r from-gray-950 to-indigo-950 px-7 py-12 text-center text-white">
                <FaTicketAlt className="mx-auto text-4xl text-purple-300 mb-5" />

                <h2 className="text-3xl font-extrabold mb-3">
                    Ready for Your Next Experience?
                </h2>

                <p className="mx-auto max-w-xl text-gray-300 mb-7">
                    Join EventHub and discover exciting events,
                    connect with people and create unforgettable memories.
                </p>

                <Link
                    to="/register"
                    className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3 font-bold text-gray-900 hover:bg-purple-100 transition"
                >
                    Get Started
                    <FaArrowRight />
                </Link>
            </section>

        </div>
    );
};

export default Home;
