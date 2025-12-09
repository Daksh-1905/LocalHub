import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import MapComponent from "../../components/MapComponent";
import { useSocket } from "../../context/SocketContext";

const CustomerDashboard = () => {
  const socket = useSocket();
  const [menuOpen, setMenuOpen] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [radius, setRadius] = useState(0);
  const [chats, setChats] = useState([]);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  const handleGetAllListings = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/getAllListings`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      let data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      navigate(`/ShowListings`, { state: { listings: data.listings } });
    } catch (error) {
      console.log(error);
    }
  };

  const handleGetNearbyListings = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/getAllListings/nearby?lng=${
          coordinates[0]
        }&lat=${coordinates[1]}&radius=${radius}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      let data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      navigate(
        `/ShowListings?lng=${coordinates[0]}&lat=${coordinates[1]}&radius=${radius}`,
        { state: { listings: data.listings } }
      );
    } catch (error) {
      console.error(error);
      return;
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const getAllChats = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/chats`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) {
          return;
        }
        let data = await response.json();
        setChats(data.chats);
        socket.emit("user:join", data._id);
      } catch (error) {
        console.error(error);
        return;
      }
    };
    getAllChats();

    // const mapConnection = async () => {
    //   const payload = { socket };
    //   try {
    //     await fetch(
    //       `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/mapConnection`,
    //       {
    //         method: "POST",
    //         credentials: "include",
    //         headers: {
    //           "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify(payload),
    //       }
    //     );
    //   } catch (error) {
    //     console.error(error);
    //     return;
    //   }
    // };
    // mapConnection();
  }, []);

  return (
    <>
      <div className="bg-gray-100 min-h-screen antialiased font-inter">
        {/* Header / Navigation */}
        <header className="bg-white sticky top-0 z-50 shadow-sm">
          <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            {/* Logo */}
            <a href="#" className="text-2xl font-bold text-indigo-600">
              LocalHub
            </a>

            {/* Links */}
            <div className="hidden md:flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                Explore
              </a>
            </div>

            {/* Profile Dropdown */}
            <div className="relative flex items-center space-x-4">
              <button
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                onClick={handleGetAllListings}
              >
                Get All Listings
              </button>

              {/* Profile Avatar Button */}
              <button
                ref={buttonRef}
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex text-sm bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <span className="sr-only">Open user menu</span>
                <img
                  className="h-9 w-9 rounded-full"
                  src="https://placehold.co/100x100/e0e7ff/6366f1?text=U"
                  alt="User avatar"
                />
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <div
                  ref={menuRef}
                  className="absolute right-0 mt-2 top-full w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5"
                  role="menu"
                >
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    role="menuitem"
                  >
                    Your Profile
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    role="menuitem"
                  >
                    Settings
                  </a>
                  <button
                    className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full md:w-96 bg-white shadow-lg p-6 space-y-8 flex-shrink-0 overflow-y-auto h-[calc(100vh-72px)]">
            {/* Recent Messages */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Recent Messages
              </h2>
              <ul className="divide-y divide-gray-200">
                {chats.map((item) => (
                  <li
                    key={item._id}
                    className="flex py-4 gap-4 cursor-pointer hover:bg-gray-50 rounded-md p-2"
                    onClick={() => {
                      navigate("/chat", {
                        state: { chat: item, role: "customer" },
                      });
                    }}
                  >
                    {/* <img
                      className="h-10 w-10 rounded-full object-cover"
                      src={item.img}
                      alt={item.name}
                    /> */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`text-sm font-medium text-gray-900 font-${
                            item.messages[item.messages.length - 1].seenStatus
                              ? "normal"
                              : "bold"
                          }`}
                        >
                          {item.to.firstName + " " + item.to.lastName}
                        </h3>
                        {/* <p className="text-xs text-gray-500">{item.time}</p> */}
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {item.messages[item.messages.length - 1].text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Favorites */}
            {/* <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                My Favorites
              </h2>
              <ul className="space-y-4">
                {[
                  {
                    title: "Farm Fresh Produce",
                    price: "$15.00 (Produce Box)",
                    img: "https://placehold.co/200x200/fecaca/991b1b?text=Local+Produce",
                  },
                  {
                    title: "Fresh Sourdough Loaf",
                    price: "$8.00",
                    img: "https://placehold.co/200x200/fde68a/854d0e?text=Baked+Goods",
                  },
                ].map((fav, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <img
                      className="h-16 w-16 rounded-md object-cover"
                      src={fav.img}
                      alt={fav.title}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600">
                        {fav.title}
                      </h3>
                      <p className="text-sm text-gray-600">{fav.price}</p>
                    </div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-6 h-6 text-red-500"
                    >
                      <path d="m11.645 20.91-1.39-1.39c-4.638-4.638-7.855-7.854-7.855-11.41a6.375 6.375 0 0 1 12.75 0c0 3.556-3.217 6.772-7.855 11.41Z" />
                    </svg>
                  </li>
                ))}
              </ul>
            </div> */}
          </aside>

          {/* Map Section */}
          <main className="flex-1 relative h-[calc(100vh-72px)] flex flex-col items-center">
            {/* Radius Input Overlay */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-11/12 max-w-lg z-10">
              <div className="relative">
                <input
                  type="number"
                  placeholder="Enter search radius (km)"
                  className="w-full px-5 py-3 rounded-full shadow-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800 placeholder-gray-400"
                  min="1"
                  max="500"
                  value={radius}
                  onChange={(e) => {
                    setRadius(e.target.value);
                  }}
                />
                <div className="absolute right-5 top-3.5 flex items-center gap-1 text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                  <span className="text-sm font-medium">km</span>
                </div>
              </div>
            </div>

            {/* Map Container */}
            <div className="w-full flex-1 bg-gray-100 relative flex items-center justify-center">
              <MapComponent
                setCoordinates={setCoordinates}
                coordinates={coordinates}
              />
            </div>

            {/* Button Below Map */}
            <div className="py-4">
              <button
                onClick={handleGetNearbyListings}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                Get All Listings within your selected radius
              </button>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default CustomerDashboard;
