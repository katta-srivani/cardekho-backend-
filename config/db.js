const { default: mongoose } = require("mongoose");
const mogoose =require("mongoose");


const connectDB=async () =>{
    try{
        const con=await mongoose.connect(process.env.MONGO_URI);
        console.log(`MONGODB Connected`);
        
    }
    catch(error){
        console.error(error.message);
        process.exit(1);
    }
};
console.log(process.env.MONGODB_URI);

module.exports=connectDB;