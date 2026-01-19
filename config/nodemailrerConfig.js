import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transportor = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.SENDER_EMAIL,
        pass: process.env.APP_PASSWORD
    }
})

export default transportor