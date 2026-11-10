const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        default: "https://h2oartbeachvillacrete.com/wp-content/uploads/2025/01/dim_DJI_0264.jpg",
        type: String,
        set: (v) => (v === "" ? "https://h2oartbeachvillacrete.com/wp-content/uploads/2025/01/dim_DJI_0264.jpg" : v),
    },
    price: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
