const express = require("express");
const router = express.Router({mergeParams : true});
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controller/review.js");


//POST route
router.post("/",isLoggedIn,validateReview, reviewController.createReview)

//delete review route
router.delete("/:reviewID" ,isLoggedIn,isReviewAuthor, reviewController.destroyReview)



module.exports = router;