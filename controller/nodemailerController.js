import transportor from "../config/nodemailrerConfig.js";

export const MailSendFunction = async (req,res)=>{
    try {
    
        const {userEmail, userMessage, emailSubject} = req.body

        // console.log(userEmail,userMessage,emailSubject);

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: userEmail,
            subject : emailSubject,
            text : userMessage
        }
        
        await transportor.sendMail(mailOption);

        return res.json({ 
            message:"email send successfully"
        })

    } catch (error) {
        console.log(error);
    }
}