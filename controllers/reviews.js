const Listing=require("../models/listings.js");
const Review=require("../models/reviews.js");

module.exports.createReview=async(req,res)=>{
    let listing=await Listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=req.user._id;

    // Fix the typo by checking and renaming the property dynamically
    if (!Array.isArray(listing.reviews)) {
        listing.reviews = listing.reveiw || []; // Use `reveiw` if `reviews` is not found
        delete listing.reveiw; // Clean up the typo for consistency
    }
    
    // Add the new review
    listing.reviews.push(newReview);
    
    
    await newReview.save();
    await listing.save();
    req.flash("success","New Review created!");
    
    res.redirect(`/listings/${listing._id}`);
    };

    module.exports.destroyReview=async(req,res)=>{
        let{id,reviewId}=req.params;

        await Listing.findByIdAndUpdate(id,{$pull:{reveiw:reviewId}});
        await Review.findByIdAndDelete(reviewId);
        req.flash("success","Review Deleted!");
        res.redirect(`/listings/${id}`);
    };