const express = require("express");
const router = express.Router( {mergeParams: true});
const wrapSync = require("../utils/wrapSync.js");


const {validateReview, isLoggedIn, isReviewAuthor} =  require("../middleware.js");

const ReviewController = require("../controllers/review.js");

//post route:
router.post("/",
validateReview,   
isLoggedIn,
 wrapSync(ReviewController.createReview));

//delete review route:
router.delete("/:reviewId",
  isReviewAuthor,
     wrapSync(ReviewController.deleteReview));

module.exports = router;