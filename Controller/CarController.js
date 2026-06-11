const Car=require("../models/Car");

const seedCars= async(req,res) =>{
    try{
        await Car.deleteMany();

        const cars = await Car.insertMany([
  {
    name: "Tata Nexon",
    brand: "Tata",
    price: 950000,
    familyType: "Small Family",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    mileage: 17,
    usage: ["City", "Highway"],
    priorities: ["Safety", "Comfort"]
    
  },
  {
    name: "Hyundai Venue",
    brand: "Hyundai",
    price: 900000,
    familyType: "Small Family",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    mileage: 18,
    usage: ["City", "Highway"],
    priorities: ["Features", "Comfort"],
  },
  {
    name: "Maruti Brezza",
    brand: "Maruti Suzuki",
    price: 880000,
    familyType: "Small Family",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    mileage: 20,
    usage: ["City", "Highway"],
    priorities: ["Mileage", "Low Maintenance"],
  
  },
  {
    name: "Mahindra XUV 3XO",
    brand: "Mahindra",
    price: 990000,
    familyType: "Small Family",
    fuelType: "Petrol",
    transmission: "Automatic",
    seatingCapacity: 5,
    mileage: 18,
    usage: ["City", "Highway"],
    priorities: ["Safety", "Performance"],
    
  },
  {
    name: "Tata Punch",
    brand: "Tata",
    price: 700000,
    familyType: "Couple",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    mileage: 20,
    usage: ["City"],
    priorities: ["Safety", "Mileage"],
    
  },
  {
    name: "Maruti Swift",
    brand: "Maruti Suzuki",
    price: 650000,
    familyType: "Couple",
    fuelType: "Petrol",
    transmission: "Manual",
    seatingCapacity: 5,
    mileage: 25,
    usage: ["City"],
    priorities: ["Mileage", "Low Maintenance"],
    
  },
  {
    name: "Hyundai Creta",
    brand: "Hyundai",
    price: 1200000,
    familyType: "Large Family",
    fuelType: "Petrol",
    transmission: "Automatic",
    seatingCapacity: 5,
    mileage: 18,
    usage: ["City", "Highway"],
    priorities: ["Comfort", "Features"],
   
  },
  {
    name: "Kia Seltos",
    brand: "Kia",
    price: 1250000,
    familyType: "Large Family",
    fuelType: "Petrol",
    transmission: "Automatic",
    seatingCapacity: 5,
    mileage: 18,
    usage: ["City", "Highway"],
    priorities: ["Features", "Comfort"],
   
  },
  {
    name: "Mahindra Scorpio N",
    brand: "Mahindra",
    price: 1600000,
    familyType: "Large Family",
    fuelType: "Diesel",
    transmission: "Manual",
    seatingCapacity: 7,
    mileage: 16,
    usage: ["Highway", "Rural", "Hills"],
    priorities: ["Performance", "Comfort"],
    
  },
  {
    name: "Mahindra Thar",
    brand: "Mahindra",
    price: 1400000,
    familyType: "Couple",
    fuelType: "Diesel",
    transmission: "Manual",
    seatingCapacity: 4,
    mileage: 15,
    usage: ["Hills", "Rural"],
    priorities: ["Performance"],
    
  },
  {
    name: "Toyota Innova Hycross",
    brand: "Toyota",
    price: 2200000,
    familyType: "Large Family",
    fuelType: "Hybrid",
    transmission: "Automatic",
    seatingCapacity: 7,
    mileage: 23,
    usage: ["City", "Highway"],
    priorities: ["Comfort", "Mileage"],
   
  },
  {
    name: "Tata Curvv EV",
    brand: "Tata",
    price: 1800000,
    familyType: "Small Family",
    fuelType: "Electric",
    transmission: "Automatic",
    seatingCapacity: 5,
    mileage: 500,
    usage: ["City", "Highway"],
    priorities: ["Safety", "Features"],
    
  }
]);

res.json({
      success: true,
      message: "Cars seeded successfully",
      count: cars.length,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to seed cars",
      error: error.message,
    });
  }
};



const getCars=async (req,res) =>{
    try{
        const cars=await Car.find();

        res.json({
            success:true,
            count:cars.length,
            cars,
        });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Failed to fetch",
            error:error.message,
        })
    }
};

const recommendCars = async (req, res) => {
  try {
    const { budget, familyType, fuelType, usage, priority } = req.body;

    const cars = await Car.find();

    const recommendations = cars.map((car) => {
      let score = 0;

      // Budget Match (30)
      if (car.price <= budget) {
        score += 30;
      }

      // Family Type Match (20)
      if (car.familyType === familyType) {
        score += 20;
      }

      // Fuel Type Match (20)
      if (car.fuelType === fuelType) {
        score += 20;
      }

      // Usage Match (15)
      if (car.usage.includes(usage)) {
        score += 15;
      }

      // Priority Match (15)
      if (car.priorities.includes(priority)) {
        score += 15;
      }

      return {
        name: car.name,
        brand: car.brand,
        price: car.price,
        fuelType: car.fuelType,
        usage: car.usage,
        detailsUrl: car.detailsUrl,
        matchPercentage: score,
      };
    });

    const topCars = recommendations
      .sort((a, b) => b.matchPercentage - a.matchPercentage)
      .slice(0, 3);

    res.status(200).json({
      success: true,
      recommendedCars: topCars,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports={
    seedCars,
    getCars,
    recommendCars,
};

