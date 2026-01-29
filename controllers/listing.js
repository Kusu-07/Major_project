const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
 const allListings =   await Listing.find({});
 res.render("listing/index.ejs", {allListings});
};

module.exports.renderNewForm = (req, res) => {
    res.render("listing/new.ejs");
};

module.exports.renderEditForm = async (req, res) => {
      let {id} = req.params;
   const listing =  await Listing.findById(id);
    if(!listing) {
       req.flash("error", "Listing you requested for doesn't exist!");
        res.redirect("/listings");
   }

   let originalImageUrl =  listing.image.url;
   originalImageUrl.replace("/upload", "/upload/h_300, w_250");
   res.render("listing/edit", {listing, originalImageUrl});
};

module.exports.showForm = async(req, res) => {
    let {id} = req.params;
   const listing = await Listing.findById(id)
   .populate({
      path:"reviews",
      populate: {
         path: "author"
      },
   })
   .populate("owner");
   if(!listing) {
       req.flash("error", "Listing not found!");
        res.redirect("/listings");
   }
   console.log(listing);
   res.render("listing/show.ejs", {listing});
};


module.exports.createListing = async(req, res, next) => { 
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, "..", filename);
    const newListing = new Listing(req.body.listing );
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
   
};

module.exports.updateListing = async(req, res) => {
    let{id} = req.params;
     let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing})
    
     if (typeof req.file !== "undifined") {
     let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};
    await listing.save();
     }

      req.flash("success", "Listing updated!");
    res.redirect("/listings");
};

module.exports.deleteListing = async(req, res) => {
     let{id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id)
    console.log(deletedListing);
    req.flash("success", "Listing deleted!");
    res.redirect("/listings");
};