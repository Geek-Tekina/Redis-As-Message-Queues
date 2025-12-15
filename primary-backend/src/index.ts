import express from "express";
import {createClient} from "redis";
import { IPayload } from "./model/payload.model";

const app = express();
app.use(express.json());

const redisClient = createClient();
redisClient.on('error', (err)=>{
    console.log("Error while creating redis client: ", redisClient);
})

app.post("/submit",async (req, res)=>{
    const problemPayload : IPayload = req.body;
    try {
        console.log("Submit method hit with payload : ", problemPayload);
        await redisClient.lPush("problems", JSON.stringify(problemPayload));
        //store in DB as well with status : pending
        res.status(200).json({
            message : "Submission recieved and stored successfully."
        })
    } catch(err) {
        console.error("Redis error:", err);
        res.status(500).send("Failed to store submission.");
    }
})

async function startPrimaryServer() {
    try {
        await redisClient.connect();
        console.log("Redis connected !!");
        app.listen(3000, ()=>{
            console.log("Server up and running on ", 3000);
        })
    } catch(err) {
        console.log("Failed to connect to redis", err);
    }
}

startPrimaryServer();