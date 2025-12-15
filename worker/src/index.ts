import {createClient} from "redis";
const redisClient = createClient();

async function processSubmission(submission : string) {
    const {problemId, code, language, userId} = JSON.parse(submission)
    console.log(`Processing submission for problemId ${problemId}...`);
    console.log(`Code: ${code}`);
    console.log(`Language: ${language}`);
    // Here you would add your actual processing logic

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Finished processing submission for problemId ${problemId}.`);
    console.log("\n\n\n\n");
}

async function startWorker() {
    try {
        await redisClient.connect();
        console.log("Worker Connected to Redis !!");

        // this is main loop which waits and picks up submission from queue
        while(true){
            try {
                const submission = await redisClient.brPop("problems", 0); // this 0 here means, it would wait infinately for any submission in queue, and then will pop it to process
                //@ts-ignore
                await processSubmission(submission?.element);
            } catch(err) {
                console.error("Error processing submission:", err);
                // Implement your error handling logic here. For example, you might want to push
                // the submission back onto the queue or log the error to a file.
            }
        }
    } catch(err){
        console.error("Failed to connect to Redis", err);
    }
}

startWorker();