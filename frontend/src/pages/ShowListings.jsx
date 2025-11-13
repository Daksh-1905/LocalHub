import React from "react";
import { Link, useLocation } from "react-router-dom";

const ShowListings = () => {
  const location = useLocation();
  const listings = location.state?.listings;
  return (
    <>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">My Listings</h2>
          <a
            href="#"
            className="hidden sm:block text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            View All
          </a>
        </div>

        {/* Listings List */}
        <ul role="list" className="divide-y divide-gray-200">
          {listings.map((ele) => (
            <li
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 gap-4"
              key={ele._id}
            >
              {/* Left side content */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">
                  Item: {ele.title}
                </h3>
                <h3 className="text-md font-semibold text-gray-900">
                  Description: {ele.description}
                </h3>
                <p className="text-gray-600">Price: Rs. {ele.price}</p>
                <p className="text-gray-600">Units Sold: {ele.unitsSold}</p>
              </div>

              {/* Right side button */}
              <div className="flex-shrink-0">
                <Link
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                  to="/chat"
                  state={{
                    recipientId: ele.vendor._id,
                    recipientFirstName: ele.vendor.firstName,
                    recipientLastName: ele.vendor.lastName,
                  }}
                >
                  Message
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ShowListings;
