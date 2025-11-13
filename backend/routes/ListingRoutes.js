const express = require("express");
const {
  tokenVerification,
  roleVerification,
} = require("../middlewares/AuthMiddleware");
const {
  postListing,
  getAllListings,
  getNearbyListings,
  getAllListingsByVendorID,
  deleteListings,
  updateListings,
} = require("../controllers/ListingController");

const router = express.Router();
router.get("/getAllListings", tokenVerification, getAllListings);
router.get("/getAllListings/nearby", tokenVerification, getNearbyListings);
router.post("/listings", tokenVerification, roleVerification, postListing);
router.get(
  "/listings",
  tokenVerification,
  roleVerification,
  getAllListingsByVendorID
);
router.delete("/listings", tokenVerification, roleVerification, deleteListings);
router.put("/listings",tokenVerification,roleVerification,updateListings)

module.exports = router;
