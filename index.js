
const dotenv=require("dotenv");
dotenv.config();

const express=require("express");
const cors=require("cors");


const connectDB=require("./config/db");

const carRoutes=require("./routes/carRoutes");


connectDB();

const app=express();

app.use(cors());

app.use(express.json());

app.get("/", (req,res) =>{
    res.json({
        success:true,
        message:"Car match API is running"
    });
});

app.use("/api/cars", carRoutes);

const PORT=process.env.PORT||5000;

app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`);
    
})