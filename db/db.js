import mongoose from "mongoose";

const connect = async(DATABASEURL)=> {
    try {
        const dbOption = {
            dbName: 'srm'
        }
        const response = await mongoose.connect(DATABASEURL, dbOption);

        if(response) {
            console.log("Database Connected Successfully...");
        } else {
            console.log("Database Not Connected");
        }
    } catch (error) {
        console.log(error.message);
    }
}

export default connect;