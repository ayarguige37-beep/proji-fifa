import {DataTypes} from "sequelize"
import sequelize from "../config/databse.js"

const matsh = sequelize.define("match",{
    id:{
      type: DataTypes.INTEGER,
       primaryKey: true,
       autoIncrement: true, 
    },
    equipeDomicile:{
        type: DataTypes.STRING ,
    },
   equipeExterieur:{
    type: DataTypes.STRING ,

   },
   stade:{
    type: DataTypes.STRING ,

   },
   villehote:{
    type: DataTypes.ENUM (
           "Ville(USA",
           "canada",
           "Mexique",
    )
   },
   deteMatch:{
    type: DataTypes.DATA ,
   },
   phase:{
    type: DataTypes.ENUM(
          "Groupe",
          "8e",
          "4e",
          "demi",
          "final",
    )
   }
}, {
tableName: "match",
timestamps: false

})
export default Match;
