import express from "express"
import dotenv from "dotenv"
dotenv.config()

const app = express()
const PORT = process.env.PORT

app.get("/", (req,res)=>{
    try {
       res.status(200).json({msg: "HELLO CFI"}) 
    } catch (error) {
       console.log(error);
       res.status(500).json({msg: error})
    }
})
app.get("/class",(req,res)=>{
    try {
         res.status(200).json({msg:"hello class"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: error})
    }
})
app.listen(PORT,()=>{
    console.log(`server chalu hogaya http://localhost${PORT}`);
})