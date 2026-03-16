
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "data.json";

function readData(){
    if(!fs.existsSync(DATA_FILE)){
        fs.writeFileSync(DATA_FILE, JSON.stringify({accounts:[]},null,2));
    }
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data){
    fs.writeFileSync(DATA_FILE, JSON.stringify(data,null,2));
}

app.post("/login",(req,res)=>{
    const {id,code} = req.body;
    const data = readData();
    const acc = data.accounts.find(a=>a.id===id && a.code===code);
    if(acc) res.json({success:true,account:acc});
    else res.json({success:false});
});

app.post("/create",(req,res)=>{
    const data = readData();
    data.accounts.push(req.body);
    writeData(data);
    res.json({success:true});
});

app.post("/update",(req,res)=>{
    const data = readData();
    const i = data.accounts.findIndex(a=>a.id===req.body.id);
    if(i!==-1){
        data.accounts[i] = req.body;
        writeData(data);
        res.json({success:true});
    }else{
        res.json({success:false});
    }
});

app.listen(PORT,()=>console.log("Server running"));
