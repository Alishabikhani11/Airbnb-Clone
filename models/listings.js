const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./reviews.js");


const listingSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
    filename:String,
    url:String,
    // default:"https://images.unsplash.com/photo-1465188035480-cf3a60801ea5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJhdmVsJTIwYW5kJTIwZXhwbG9yZXxlbnwwfHwwfHx8MA%3D%3D",
    // set:(v)=> v===' '? "https://images.unsplash.com/photo-1465188035480-cf3a60801ea5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJhdmVsJTIwYW5kJTIwZXhwbG9yZXxlbnwwfHwwfHx8MA%3D%3D":v,
    },
    price:Number,
    location:String,
    country:String,
    reveiw:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        },
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id: {$in:listing.reveiw}});
    }
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;