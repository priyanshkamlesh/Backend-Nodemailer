import express from 'express'
import dotenv from 'dotenv'

dotenv.config();

const port = process.env.port
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", (req,res)=>{
    res.send("Hello There")
})

//ALL ROUTES
import nodemailerRoute from './routes/nodemailerRoute.js'
app.use(nodemailerRoute)

app.listen(port,()=>{
    console.log("server is on!!!!");
    
})