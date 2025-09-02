const mongoose = require("mongoose");
const Schema = mongoose.Schema; // Corrected: mongoose.Schema
const Review = require("./review.js"); // We need to require the Review model

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  
   // ...
image: {
    filename: String,
    url: String,
},
// ...
  price: {
    type: Number,
    default: 0,
  },
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId, // Corrected: Schema.Types.ObjectId
      ref: "Review",
    },
  ],
   owner : {
        type : Schema.Types.ObjectId,
         ref : "User",
   }
});

// Mongoose Middleware to delete associated reviews after a listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing && listing.reviews.length) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;