const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingNamePattern = /^[\p{Lu}][\p{L}\p{M}\d]*(?:[ '&’.,()-]+[\p{L}\p{M}\d]+)*$/u;

const listingSchema = new Schema({
    title: {
        type: String,
        required: [true, "Title is required."],
        trim: true,
        minlength: [3, "Title must be at least 3 characters long."],
        match: [listingNamePattern, "Title must start with a capital letter and use valid name characters."],
    },
    description: String,
    image: {
        default: "https://h2oartbeachvillacrete.com/wp-content/uploads/2025/01/dim_DJI_0264.jpg",
        type: String,
        set: (v) => (v === "" ? "https://h2oartbeachvillacrete.com/wp-content/uploads/2025/01/dim_DJI_0264.jpg" : v),
    },
    price: {
        type: Number,
        required: [true, "Price is required."],
        min: [1, "Price must be greater than 0."],
        validate: {
            validator: (value) => value == null || Number.isFinite(value),
            message: "Price must be a valid number.",
        },
    },
    location: {
        type: String,
        required: [true, "Location is required."],
        trim: true,
        minlength: [2, "Location must be at least 2 characters long."],
        match: [listingNamePattern, "Location must start with a capital letter and use valid name characters."],
    },
    country: {
        type: String,
        required: [true, "Country is required."],
        trim: true,
        minlength: [2, "Country must be at least 2 characters long."],
        match: [listingNamePattern, "Country must start with a capital letter and use valid name characters."],
    },
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
