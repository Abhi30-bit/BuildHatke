const express= require('express');
const bidModal = require('../Modal/bidModal');
const bidRoute = express.Router();

bidRoute.post('/', async (req, res) => {
//   const { projectId, userId, amount, message } = ;

  const bid = await bidModal.create(req.body);

  res.json({ msg: "success", bid });
});
bidRoute.get('/:id', async (req, res) => {
    const id = req.params.id
  const bids = await bidModal.findById(id);

  res.json({"msg":"success","bids":bids});
});

bidRoute.get('/',async (req,res)=>{
    const bids = await bidModal.find();
    res.json({"msg":"success","bids":bids});
})
module.exports = bidRoute;