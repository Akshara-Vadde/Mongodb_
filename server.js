var express=require("express");
var app=express();
var mongoose=require("mongoose");
var bodyParser=require("body-parser");

app.use(express.static(__dirname+"/public"));
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());




var LeadSchema=mongoose.Schema({
    fullname:String,
    age:Number,
    place:String,
});

var LeadModel=mongoose.model("lead",LeadSchema);

mongoose
    .connect("mongodb://Akshara:Chukka61@ac-45lrfbw-shard-00-00.w5td4xf.mongodb.net:27017,ac-45lrfbw-shard-00-01.w5td4xf.mongodb.net:27017,ac-45lrfbw-shard-00-02.w5td4xf.mongodb.net:27017/First_one?ssl=true&replicaSet=atlas-11jcup-shard-0&authSource=admin&appName=Mongo")
    .then(() => {
      console.log("Connected");
    })
    .catch((err) => {
      console.log(err);
    });


app.post("/adddetail",(req,res)=>{
  console.log(req.body);
  var newLead=new LeadModel(req.body);
  newLead.save().then(()=>{
    res.send("ipoindi");
  })
})

app.get("/",(req,res)=>{
    res.send("hello,please wait");
})

app.listen(3600,()=>{
    console.log("server is on port 3600")
})