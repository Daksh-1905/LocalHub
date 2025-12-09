import React, { useState, useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useSocket } from "../../context/SocketContext";

const VendorDashboard = () => {
  const socket = useSocket();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [listings, setListings] = useState([]);
  const [increment, setIncrement] = useState(false);
  const [totalIncome, setTotalIncome] = useState(0);
  const [chats, setChats] = useState([]);
  const toggleProfileMenu = () => {
    setProfileMenuOpen(!profileMenuOpen);
  };

  const navigate = useNavigate();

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
      return;
    }
  };

  const handleDeleteListing = async (ele) => {
    try {
      // console.log(typeof ele._id);
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/listings?_id=${
          ele._id
        }`,
        {
          method: "DELETE",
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
      alert(data.message);
      setListings(listings.filter((element) => element._id !== ele._id));
    } catch (error) {
      console.error(error);
      return;
    }
  };

  const handleIncrementDecrementListing = async (ele, payload) => {
    if (payload.unitsSold < 0) {
      return;
    }
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/listings?_id=${
          ele._id
        }`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      let data = await response.json();
      alert(data.message);
      if (!response.ok) {
        return;
      }
      // setListings(
      //   listings.map((element) =>
      //     element._id === ele._id
      //       ? {
      //           ...element,
      //           unitsSold: element.unitsSold + (increment ? 1 : -1),
      //         }
      //       : element
      //   )
      // );
      // setTotalIncome(totalIncome + (increment ? ele.price : -ele.price));
      return;
    } catch (error) {
      console.error(error);
      return;
    }
  };

  useEffect(() => {
    const getListingsByID = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/listings`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) {
          navigate("/login");
          alert(response.statusText);
          return;
        }
        let data = await response.json();
        setListings(data.listings);
        const total = data.listings.reduce((acc, listing) => {
          return acc + listing.price * listing.unitsSold;
        }, 0);
        setTotalIncome(total);
      } catch (error) {
        console.error(error);
        return;
      }
    };
    getListingsByID();
  }, [increment]);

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
    getAllChats();
  }, []);

  return (
    <>
      <div className="bg-gray-100 min-h-screen flex font-sans">
        {/* Sidebar (Chats) */}
        <aside className="w-72 bg-white shadow-md flex flex-col">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-indigo-600">Chats</h2>
            {/* <button className="text-indigo-500 hover:text-indigo-700">✚</button> */}
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map((item) => (
              <div
                key={item._id}
                className="flex py-4 gap-4 cursor-pointer hover:bg-gray-50 rounded-md p-2"
                onClick={() => {
                  navigate("/chat", { state: { chat: item, role: "vendor" } });
                }}
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm font-medium text-gray-900 font-${
                        item.messages[item.messages.length - 1].seenStatus
                          ? "normal"
                          : "bold"
                      }`}
                    >
                      {item.from.firstName + " " + item.from.lastName}
                    </h3>
                    {/* <p className="text-xs text-gray-500">{item.time}</p> */}
                  </div>
                  <p className="text-sm text-gray-600 truncate">
                    {item.messages[item.messages.length - 1].text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Section */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white sticky top-0 z-50 shadow-sm">
            <nav className="px-6 py-4 flex justify-between items-center">
              <a href="#" className="text-2xl font-bold text-indigo-600">
                LocalHub
              </a>

              <div className="hidden md:flex items-center space-x-6">
                <Link
                  to="/vendorDashboard"
                  className="text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  Dashboard
                </Link>
                {/* <Link
                  to="/chat"
                  className="text-gray-600 hover:text-indigo-600 transition-colors"
                  state={{ recipientId: "6901d0e5ab501e8f1551dcb7" }}
                >
                  Messages{" "}
                  <span className="ml-1 bg-indigo-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                    3
                  </span>
                </Link> */}
              </div>

              {/* Profile Menu */}
              <div className="relative flex items-center space-x-4">
                <Link
                  to="/createListing"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  Create New Listing
                </Link>

                <button
                  onClick={toggleProfileMenu}
                  className="flex text-sm bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  <img
                    className="h-9 w-9 rounded-full"
                    src="https://placehold.co/100x100/e0e7ff/6366f1?text=U"
                    alt="User avatar"
                  />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 top-full w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Your Profile
                    </a>
                    <button
                      className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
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
          <main className="flex-1 px-6 py-8 overflow-y-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome, Vendor!
            </h1>
            <p className="text-gray-600 mb-8">
              Here's what's happening with your shop today.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm font-medium text-gray-500">
                  Active Listings
                </h3>
                <p className="mt-1 text-3xl font-semibold text-gray-900">
                  {listings.length}
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm font-medium text-gray-500">
                  Unread Messages
                </h3>
                <p className="mt-1 text-3xl font-semibold text-gray-900">3</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-sm font-medium text-gray-500">
                  Total Earnings (This Month)
                </h3>
                <p className="mt-1 text-3xl font-semibold text-gray-900">
                  ₹{totalIncome}
                </p>
              </div>
            </div>

            {/* Listings */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  My Listings
                </h2>
                <a
                  href="#"
                  className="hidden sm:block text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  View All
                </a>
              </div>

              <ul className="divide-y divide-gray-200">
                {listings.map((ele) => (
                  <li
                    key={ele._id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 gap-4"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        Item: {ele.title}
                      </h3>
                      <p className="text-gray-600">
                        Description: {ele.description}
                      </p>
                      <p className="text-gray-600">Price: Rs. {ele.price}</p>
                      <p className="text-gray-600">
                        Units Sold: {ele.unitsSold}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                      <Link
                        className="text-indigo-600 hover:text-indigo-500 font-medium"
                        to="/createListing"
                        state={{ ele }}
                      >
                        Edit
                      </Link>
                      <span className="text-gray-300">|</span>
                      <button
                        className="text-red-600 hover:text-red-500 font-medium"
                        onClick={() => handleDeleteListing(ele)}
                      >
                        Delete
                      </button>
                      <span className="text-gray-300">|</span>

                      {/* - Button */}
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-700 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onClick={() => {
                          setIncrement(false);
                          const payload = {
                            unitsSold: ele.unitsSold - 1,
                          };
                          handleIncrementDecrementListing(ele, payload);
                        }}
                      >
                        −
                      </button>

                      {/* + Button */}
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-indigo-50 text-indigo-600 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onClick={() => {
                          setIncrement(true);
                          const payload = {
                            unitsSold: ele.unitsSold + 1,
                          };
                          handleIncrementDecrementListing(ele, payload);
                        }}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-gray-100 text-gray-500 text-center text-sm py-4">
            © 2025 LocalHub. All rights reserved.
          </footer>
        </div>
      </div>
    </>
  );
};

export default VendorDashboard;
