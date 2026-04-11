const express = require("express") ; 
const app = express() ; 
app.use(express.json()) ; 
// users routes
const usersRoutes  = require("./routes/users") ; 
app.use('/api/users',usersRoutes) ; 

app.listen(3000,()=>{
    console.log("http://localhost:3000/") ; 
}) ;

