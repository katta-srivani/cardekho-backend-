const express= require("express");

const{
    seedCars,
    getCars,
    recommendCars,
}=require("../Controller/CarController");

const {explainCar, explainCars}=require("../Controller/aiController");

const router=express.Router();

router.post("/seed",seedCars);
router.post("/recommend",recommendCars);
router.post("/explain", explainCars);
router.get("/",getCars);

module.exports=router;
