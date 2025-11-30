const express = require("express");
const router = express.Router();
const flash = require("connect-flash");
const {isLoggedIn , isOwner , validateListing} = require("../middleware.js");
const listingController = require("../controller/listing.js"); 


const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });


//new listing route
router.get("/new",isLoggedIn, listingController.createListingForm)

//create route
router.post("/",isLoggedIn, upload.single("listing[image]"), validateListing,   listingController.createListing)

//delete route
router.delete("/:id",isLoggedIn, isOwner, listingController.destroyListing)

//edit form route
router.get("/:id/edit",isLoggedIn, isOwner, listingController.editListingForm)

//edit route
router.put("/:id",isLoggedIn,isOwner, upload.single("listing[image]"), validateListing, listingController.editListing)

//view details route
router.get("/:id", listingController.viewListing)

//index route
router.get("/", listingController.viewAllListing)


module.exports = router;