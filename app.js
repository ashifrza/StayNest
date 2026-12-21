const express = require("express");
const app = express();
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const port = 8080;
const Listing = require("./models/listing")
const path = require("path");
const MONGO_URL = "mongodb://127.0.0.1:27017/StayNest";
const ejsMate = require("ejs-mate");

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });


async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send("hey Im Root");
});

//index Route+++++++++++++++++++++++++++++++++++++++++
app.get("/listings", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings });
});

//new Routes+++++++++++++++++++++++++++++++++++++++++++
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs", { listing: {}, validationErrors: [] });
})

//show Routes++++++++++++++++++++++++++++++++++++++++++
app.get("/listings/:id", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show", { listing });
});

//create Routes++++++++++++++++++++++++++++++++++++++++
app.post("/listings", async (req, res, next) => {
    // let {title, description, image, price , location, country} = req.body
    const newListing = new Listing(req.body.listing || {});
    try {
        await newListing.save();
        res.redirect("/listings");
    } catch (error) {
        if (!(error instanceof mongoose.Error.ValidationError)) {
            next(error)
            throw error;
        }

        res.status(400).render("listings/new.ejs", {
            listing: req.body.listing || {},
            validationErrors: Object.values(error.errors),
        });
    }
});

//edit Routes++++++++++++++++++++++++++++++++++++++++++
app.get("/listings/:id/edit", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing, validationErrors: [] })
});


//update Routes++++++++++++++++++++++++++++++++++++++++
app.post("/listings/:id", async (req, res) => {
    let { id } = req.params;
    const updatedListing = req.body.listing || {};
    try {
        await Listing.findByIdAndUpdate(id, updatedListing, { runValidators: true });
        res.redirect(`/listings/${id}`);
    } catch (error) {
        if (!(error instanceof mongoose.Error.ValidationError)) {
            throw error;
        }

        res.status(400).render("listings/edit.ejs", {
            listing: { ...updatedListing, _id: id },
            validationErrors: Object.values(error.errors),
        });
    }
});

//delete Routes+++++++++++++++++++++++++++++++++++++++++
app.delete("/listings/:id", async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
});




// app.get("/testListing", async (req, res) => {
//     let sampleListing = new Listing({
//         title: "My Villa",
//         description: "By the beaches",
//         price: 9000,
//         location: "pune",
//         country: " india",
//     });

//     await sampleListing.save();
//     console.log("Sample is Saved!")
//     res.send("Successful Testing")
// })

//middleware+++++++++++++++++++++++++++++++++++
app.use((err, req, res, next) => {
    res.send("Something went wrong")
});



app.listen(port, () => {
    console.log(`listening to port ${port}`);
});
