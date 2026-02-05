import express from "express"
import dotenv from "dotenv"

dotenv.config({
    path:"./.env"
})


const app = express()



app.listen(process.env.PORT,()=>{
    console.log(`server succesfully started on http://localhost:${process.env.PORT}`)
})