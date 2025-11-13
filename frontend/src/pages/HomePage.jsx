import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="bg-gray-50 antialiased font-inter">
      {/* Header / Navigation */}
      <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold text-indigo-600">
            LocalHub
          </a>

          {/* Navigation Links (for larger screens) */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="#features"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#categories"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Categories
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              About
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <Link
              to="/login"
              className="text-gray-600 hover:text-indigo-600 transition-colors px-4 py-2 rounded-lg text-sm font-medium"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Register
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
            {/* Hero Text */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                Discover what's just{" "}
                <span className="text-indigo-600">around the corner.</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
                From home-baked bread to local tutoring, LocalHub connects you
                with the talented vendors and services right in your
                neighborhood.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#"
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
                >
                  Explore Nearby
                </a>
                <a
                  href="#"
                  className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200 transition-colors border border-gray-200"
                >
                  Become a Vendor
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="hidden md:block">
              <img
                src="https://placehold.co/600x450/c4b5fd/6d28d9?text=Your+Neighborhood+Map&font=inter"
                alt="Illustrated map of a neighborhood"
                className="rounded-lg shadow-2xl aspect-video object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/600x450/e0e7ff/6366f1?text=Local+Community+Map";
                }}
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Your Community Marketplace
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Find, connect, and support your local community in three simple
                steps.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                  {/* Map Pin Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  Find Local Gems
                </h3>
                <p className="mt-2 text-gray-600">
                  Use our interactive map to see what services and goods are
                  offered in your immediate area.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                  {/* Chat Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-3.86 8.25-8.625 8.25a9.003 9.003 0 0 1-5.375-1.625l-2.625.625a.375.375 0 0 1-.437-.438l.625-2.625a8.963 8.963 0 0 1-1.625-5.375C3.75 7.444 7.61 3.75 12.375 3.75S21 7.444 21 12Z"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  Chat Directly
                </h3>
                <p className="mt-2 text-gray-600">
                  Talk to vendors in real-time using our built-in chat. No
                  middlemen, just you and your neighbor.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                  {/* Heart Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  Support Community
                </h3>
                <p className="mt-2 text-gray-600">
                  Every purchase supports a local artisan, baker, or tutor right
                  in your own community.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="bg-indigo-50 py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                What will you find?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Explore popular categories and discover the talent in your area.
              </p>
            </div>

            {/* Category Grid */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                {
                  title: "Baked Goods",
                  color: "fde68a/854d0e",
                },
                {
                  title: "Tutoring",
                  color: "a5f3fc/0e7490",
                },
                {
                  title: "Handmade Crafts",
                  color: "d9f99d/3f6212",
                },
                {
                  title: "Local Produce",
                  color: "fecaca/991b1b",
                },
              ].map((cat, i) => (
                <a
                  key={i}
                  href="#"
                  className="relative rounded-lg overflow-hidden h-64 shadow-lg group"
                >
                  <img
                    src={`https://placehold.co/400x400/${
                      cat.color
                    }?text=${encodeURIComponent(cat.title)}`}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                    {cat.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <h4 className="text-2xl font-bold text-white">LocalHub</h4>
              <p className="mt-2 text-gray-400">
                Connecting communities, one neighborhood at a time.
              </p>
            </div>

            {/* Explore */}
            <div>
              <h5 className="text-lg font-semibold text-white">Explore</h5>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#" className="hover:text-white">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Become a Vendor
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h5 className="text-lg font-semibold text-white">Company</h5>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Press
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h5 className="text-lg font-semibold text-white">Support</h5>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Trust & Safety
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
            &copy; 2025 LocalHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
