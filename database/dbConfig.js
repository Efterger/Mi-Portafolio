import mongoose from "mongoose";

const dbConnection = async() => {
    try {

        await mongoose.connect(process.env.DB_CONNECTION);

        console.log('Base de datos online');
    } catch (err) {
        console.log(err); 
        throw new Error('Error a la hora de iniciar la base de datos')
    }
}

export { dbConnection };