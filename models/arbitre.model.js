import { DataTypes } from "sequelize";
import sequelize from '../config/databse.JS'

const Arbitre = sequelize.define("arbitres", {
    id: {
        type: DataTypes.INTEGER,
        primarykey: true,
        autoIncrement: true
    },
    nom: {
        type: DataTypes.STRING,


    },
    prenom: {
        type: DataTypes.STRING,
    },
    nationalite: {
        type: DataTypes.STRING, // MAGHRIB /MOGHRIB
        
    },
    confederation : {
        type: DataTypes.ENUM(
            "UEFA",
            "CAF",
            "AFC"
    )

    },
    categorie: {
        type: DataTypes.ENUM(
            "central",
            "assistant",
            "VAR"

        )
    },
    experience: {
        type: DataTypes.INTEGER,
        DefaultValue: 0
    },
    status: {
        type: DataTypes.ENUM(
            "actif",
            "suspendu",
            "blesse",
            "retraite"
        )
    }
}, {
    tableName: "arbitres",
    timestamps: false

})
export default Arbitre;