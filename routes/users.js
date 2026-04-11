const express = require("express") ; 
const router = express.Router() ; 
const cntr = require("../controllers/userController") ; 

router.get("/",cntr.getUsers) ; 
router.get("/:id",cntr.showUser) ; 
router.post("/",cntr.addUser);
router.put("/:id",cntr.updateUser);
router.delete("/:id",cntr.deleteUser) ; 
module.exports = router