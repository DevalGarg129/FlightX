import { createClient } from "redis";

const client = createClient({
    url: process.env.REDIS_URL || "redis://red-d7icc8l8nd3s73dlanmg:6379"
});

client.on("error", (err) => {
    console.log("Redis Error: ", err);
});

await client.connect();
export default client;
