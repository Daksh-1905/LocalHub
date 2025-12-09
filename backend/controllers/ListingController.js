const Listing = require("../models/ListingModel");
const { all } = require("../routes/AuthRoutes");
const mongoose = require("mongoose");

const postListing = async (req, res) => {
  try {
    const { title, description, price, coordinates, unitsSold } = req.body;
    const vendor = {
      _id: req.user._id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
    };
    const listing = new Listing({
      title: title,
      description: description,
      price: price,
      vendor: vendor,
      location: { type: "Point", coordinates: coordinates },
      unitsSold: unitsSold,
    });
    await listing.save();
    return res.status(200).json({ message: "Listing created successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const getAllListings = async (req, res) => {
  try {
    // console.log(req.cookies);
    const listings = await Listing.find({});
    return res.status(200).json({
      message: "Listings fetched successfully",
      listings: listings,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const getNearbyListings = async (req, res) => {
  try {
    // console.log(req.query);
    const lng = req.query.lng;
    const lat = req.query.lat;
    const radius = req.query.radius * 1000;
    const listings = await Listing.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
          $maxDistance: radius,
        },
      },
    });
    // console.log(listings);
    return res
      .status(200)
      .json({ message: "Listings fetched successfully", listings: listings });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const getAllListingsByVendorID = async (req, res) => {
  try {
    console.log(typeof req.user._id);
    const listings = await Listing.find({
      vendor: {
        _id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
      },
    });
    console.log(listings);
    return res
      .status(200)
      .json({ message: "Listings fetched Succesfully", listings: listings });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const deleteListings = async (req, res) => {
  try {
    const listing = await Listing.findById(req.query._id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    if (!listing.vendor._id === req.user._id) {
      return res
        .status(403)
        .json({ message: "You can delete your own listings only" });
    }
    await Listing.findByIdAndDelete(req.query._id);
    return res.status(200).json({ message: "Listing deleted successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const updateListings = async (req, res) => {
  try {
    const listing = await Listing.findById(req.query._id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    if (!listing.vendor._id === req.user._id) {
      return res
        .status(403)
        .json({ message: "You can update your own listings only" });
    }
    const { title, description, price, coordinates, unitsSold } = req.body;
    const updatedFields = {
      title: title || listing.title,
      description: description || listing.description,
      price: price || listing.price,
      location: {
        type: "Point",
        coordinates: coordinates || listing.location.coordinates,
      },
      unitsSold: unitsSold || listing.unitsSold,
    };
    await Listing.findByIdAndUpdate(req.query._id, updatedFields);
    return res.status(200).json({ message: "Listing updated successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

module.exports = {
  postListing,
  getAllListings,
  getNearbyListings,
  getAllListingsByVendorID,
  deleteListings,
  updateListings,
};
