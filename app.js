const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")

const app=express()
app.use(cors())
app.use(express.json())


mongoose.connect("mongodb://archana:archana@ac-58g5bmi-shard-00-00.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-01.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-02.5ys18b0.mongodb.net:27017/coursedb?ssl=true&replicaSet=atlas-cngkhq-shard-0&authSource=admin&appName=Cluster0").then(
    ()=>{

        console.log("mongodb created")
    }
).catch(

    (error)=>{

        console.log(error)
    }
)

const Log=mongoose.model("Logs",new mongoose.Schema({

    name:String,
    department:String,
    sem:String,
    course:String,
    systemNo:String,
    login_time:String,
    logout_time:String,
    date:String
}))
app.get("/view-course",async(request,response)=>{
    const Logs=await Log.find()
    response.json(Logs)
})

app.post ("/add-course",async(request,response)=>{

   await Log.create(request.body)
    await response.json({"status":"success"})
}  )
app.listen(3000,()=>{

    console.log("server started")
})
