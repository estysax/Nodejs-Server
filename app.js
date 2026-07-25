import express from "express";
import dotenv from "dotenv";
dotenv.config();
const port= process.env.PORT ?? 3000
const app = express();
app.get("/", (req, res) => {
    res.json("Welcome")
});

app.get("/get-students",(req, res)=>{
    res.json("add new students")
})
app.post("/create-student",(req, res) => {
  res.json({message: "data fetched"})  
})
app.post("/create-one-students", (req, res) => {
    res.json("put one student)
}







app.listen(port, (console.log(`server is running on port ${port}`)));
