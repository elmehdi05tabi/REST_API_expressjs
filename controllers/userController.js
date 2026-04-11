let users = require("../users.json") ; 
let nextId = 4 ; 
// get all users 
exports.getUsers = (req,res)=>{
    res.json({success:true,data:users}) ; 
}
// show user
exports.showUser = (req,res)=>{
    const user = users.find(u => u.id == req.params.id) ; 
    if(!user) {
        return res.status(404).json({success:false,"message":"user Not Found"}) ;     
    }
    res.json({success:true,data:user}) ; 
}
// add user 
exports.addUser = (req,res)=>{
      if (!req.body) {
    return res.status(400).json({ message: 'Body manquant' });
  }
    const {name,age} = req.body 
    if(!name || !age) {
        return res.status(404).json({success:false,message:"name et email requis"})
    }
    const newUser = {
        id : nextId++,
        name : name,
        age : age
    }
    users.push(newUser) ; 
    res.status(201).json({success:true,message:"user is created ",data:newUser})
} 

// update user 
exports.updateUser =  (req,res)=>{
    const user = users.find(u=>u.id == req.params.id) ; 
    if(!user){
       return res.status(404).json({success:false,message:"Introvable"})
    }
    const {name,age} = req.body ; 
    if(name) user.name = name
    if(age) user.age = age
    res.json({success:true,data:user})
}
exports.deleteUser = (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: 'Introuvable' });

  users.splice(index, 1);
  res.json({ success: true, message: 'Utilisateur supprimé' });
};