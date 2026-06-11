const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    price: Number,
    familyType: String,
    fuelType: String,
    transmission: String,
    seatingCapacity: Number,
    mileage: Number,
    usage: [String],
    priorities: [String],
   
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Car", carSchema);