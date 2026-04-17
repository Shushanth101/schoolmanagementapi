import express from "express";
import { configDotenv } from "dotenv";
import schoolRouter from "./routes/schoolRoutes.js"

configDotenv();
const app = express();
const port = process.env.PORT || 3000;


app.use(express.json());

app.use("/api/school", schoolRouter)


app.listen(port, () => {
    console.log(`server started on port ${port}`)
})