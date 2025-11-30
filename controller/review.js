const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing");
const Review = require("../models/review");


module.exports.createReview = wrapAsync(async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    console.log(newReview.author );
    
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success","new review added");
    res.redirect(`/listings/${id}`);
})

module.exports.destroyReview = wrapAsync(async (req,res)=>{
    let {id,reviewID} = req.params;

    await Listing.findByIdAndUpdate(id , {$pull : {reviews : reviewID}});
    await Review.findByIdAndDelete(reviewID);

    req.flash("success","review deleted");
    res.redirect(`/listings/${id}`);
})