const express = require('express');
const app = express();

const port = 3000;
app.use(express.json());
const users = [{
    name : "john wick",
    kideny: [{
        healthy : false
    }]
}];


app.get('/', (req, res) => {
    const johnKidneys = users[0].kideny;
    let noOfhealthykidnies = 0;
    const noOfTotalKidneys = johnKidneys.length;
    for(let i = 0 ; i<johnKidneys.length;i++){
        if(johnKidneys[i].healthy){
            noOfhealthykidnies += 1;
        }
    }
    const noOfUnhealthykidenies = noOfTotalKidneys - noOfhealthykidnies;

    res.json({
        noOfTotalKidneys,
        noOfUnhealthykidenies,
        noOfhealthykidnies
    });
});

app.post("/", function(req,res){
    const ishealthy = req.body.ishealthy;
    console.log(req.body)
    users[0].kideny.push({
        healthy : ishealthy
    })
    res.json({
        message: "Kidney added successfully",
        users
    });
    
})
// Updating unhealthy kidney to healthy 
app.put("/",function(req,res){
    for ( let i = 0 ; i<users[0].kideny.length;i++){
        users[0].kideny[i].healthy = true;
    }
    res.json({
        msg : "done"
    })
})
// Removing unhealthy kidney 

app.delete("/",function(req,res){
    if(atleastoneUnhealthykidney()){
    const newKidney = []
    for(let i = 0;i<users[0].kideny.length;i++){
        if(users[0].kideny[i].healthy){
            newKidney.push({
                healthy : true
            })
        }
       
    }
    users[0].kideny = newKidney
    
    res.json({
        msg:"done"
    })
    }
    else{
        res.status(411).json({msg:"you have no unhealthy kidneys"});
    }
    
})
function atleastoneUnhealthykidney (){
    let unhealthykidney = false;
    for(let i = 0; i<users[0].kideny.length;i++){
        if(!(users[0].kideny[i].healthy)){
            unhealthykidney = true;
        }
    }
    return unhealthykidney;
}
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});