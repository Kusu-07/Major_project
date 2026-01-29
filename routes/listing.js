const express = require("express");
const router = express.Router();
const wrapSync = require("../utils/wrapSync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} =  require("../middleware.js");

const ListingController = require("../controllers/listing.js");
const { render } = require("ejs");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

router.route("/")
.get( wrapSync( ListingController.index))
.post(
   isLoggedIn,
    upload.single("listing[image]"),
     validateListing,
    wrapSync(ListingController.createListing));


//new route:

 router.get("/new", isLoggedIn, ListingController.renderNewForm);

router.route("/:id")
.get(
    wrapSync (ListingController.showForm))
    .put(
   isLoggedIn,
   isOwner,
   upload.single("listing[image]"),
    validateListing,
    wrapSync (ListingController.updateListing))
    .delete(
   isLoggedIn,
   isOwner,
    wrapSync (ListingController.deleteListing));

//Edit route:

 router.get("/:id/edit",
   isLoggedIn, 
   isOwner, wrapSync (ListingController.renderEditForm));


module.exports =  router;