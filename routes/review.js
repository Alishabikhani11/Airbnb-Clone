const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");

const Review=require("../models/reviews.js");
const Listing=require("../models/listings.js");

const{validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");
const reviewController=require("../controllers/reviews.js");




//reviews
//POST route
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview)
);
    
    //Delete Review
router.delete(
        "/:reviewId",
        isLoggedIn,
        isReviewAuthor,
        wrapAsync(reviewController.destroyReview)
    );
    

module.exports=router;