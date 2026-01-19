import express from 'express'
import { MailSendFunction } from '../controller/nodemailerController.js';

const route=express.Router()

route.post("/mailsending", MailSendFunction)

export default route;