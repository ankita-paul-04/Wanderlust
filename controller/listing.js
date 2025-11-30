const mongoose = require("mongoose");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing");


module.exports.createListingForm = (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.createListing = wrapAsync(async (req, res, next) => {
    let url  = req.file.path;
    let filename = req.file.filename;
    
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url,filename};
    await newListing.save();
    req.flash("success","new listing added");
    res.redirect("/listings");
})

module.exports.destroyListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
     // If ID format is invalid
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ExpressError(400, "Invalid ID format.");
    }
    let deletedList = await Listing.findByIdAndDelete(id);
     // If no document found
    if (!deletedList) {
        throw new ExpressError(404, "Invalid ID! Listing not found.");
    }
    console.log(deletedList);
    req.flash("success","listing deleted");
    res.redirect("/listings");
})

module.exports.editListingForm = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error","The listing you want to edit doesn't exist");
        return res.redirect("/listings");
    }
    let listingImage = listing.image.url;
    listingImage = listingImage.replace("/upload","/upload/h_250");
    res.render("listings/edit.ejs", { listing , listingImage});
})

module.exports.editListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing })

    if(typeof req.file != "undefined"){
      let url  = req.file.path;
      let filename = req.file.filename;
      listing.image = {url,filename};
      await listing.save();
    }

    req.flash("success","listing edited");
    res.redirect(`/listings/${id}`)
})

module.exports.viewListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    // If ID format is invalid
    // if (!mongoose.Types.ObjectId.isValid(id)) {
    //     throw new ExpressError(400, "Invalid ID format.");
    // }
    let listing = await Listing.findById(id)
    .populate({
        path : "reviews",
        populate : {
            path : "author"
        },
    })
    .populate("owner");
    // If no document found
    if (!listing) {
        req.flash("error","The listing you search for doesn't exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
})


module.exports.viewAllListing = wrapAsync(async (req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings })
})