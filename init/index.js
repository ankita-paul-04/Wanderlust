const mongoose = require("mongoose");
const Listing = require("../models/listing");
const initData = require("./data");

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
main()
.then(()=>{console.log("DB is connected..")})
.catch((err)=>{console.log(err)});

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj , owner :'6920861fe1e384f84f51c38b' }));
    await Listing.insertMany(initData.data);
    console.log("database initialized");
}

initDB();