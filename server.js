import sequelize from "./config/databse.js";
import database from "./config/databse.js";
import express from "express";


const app = express();
app.use(express.json())


const main = async() => { // async = had function ratakhd wa7ad lwa9t
    try {
        await sequelize.authenticate();
        console.log("ra7 database khadama")
        
    } catch (err) {
        console.log({error: err.message})
        
    }
     

} 

main()
