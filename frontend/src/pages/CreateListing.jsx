import React, { useState } from "react";
import MapComponent from "../components/MapComponent";
import { useNavigate, useLocation } from "react-router-dom";

const CreateListing = () => {
  const location = useLocation();
  const ele = location.state?.ele || null;
  const unitsSold = ele?.unitsSold || 0;
  const [title, setTitle] = useState(ele?.title || "");
  const [description, setDescription] = useState(ele?.description || "");
  const [price, setPrice] = useState(ele?.price || "");
  const [coordinates, setCoordinates] = useState(null);

  const navigate = useNavigate();

  const handleCreateUpdateListing = async (e) => {
    e.preventDefault();
    const payload = { title, description, price, coordinates, unitsSold };
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_SERVER_LOCAL}/api/listings${
          ele ? `?_id=${ele._id}` : ""
        }`,
        {
          method: ele ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      let data = await response.json();
      if (!response.ok) {
        alert(data.message);
        setTitle("");
        setDescription("");
        setPrice("");
        setCoordinates(null);
        return;
      }
      alert(data.message);
      navigate("/vendorDashboard");
    } catch (error) {
      console.error(error);
      return;
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-evenly bg-gray-100 px-4 py-10 font-inter">
        <form
          onSubmit={handleCreateUpdateListing}
          className="bg-white shadow-lg rounded-2xl w-full max-w-lg p-8 border border-gray-100"
        >
          {/* Form Header */}
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            {ele ? "Update Listing" : "Add New Listing"} 🛍️
          </h2>

          {/* Title Field */}
          <div className="mb-6">
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g. Homemade Cookies"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            />
          </div>

          {/* Description Field */}
          <div className="mb-6">
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Describe your product or service..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 resize-none"
            ></textarea>
          </div>

          {/* Price Field */}
          <div className="mb-6">
            <label
              htmlFor="price"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500">₹</span>
              <input
                type="number"
                id="price"
                name="price"
                placeholder="Enter price"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                }}
                required
                className="w-full pl-7 pr-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-150"
          >
            {ele ? "Update Listing" : "Publish Listing"}
          </button>

          {/* Small note */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Make sure all details are accurate before publishing.
          </p>
        </form>
        <MapComponent
          setCoordinates={setCoordinates}
          coordinates={coordinates}
        />
      </div>
    </>
  );
};

export default CreateListing;
