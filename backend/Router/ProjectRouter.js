const express = require('express');
const ProjectModal = require('../Modal/ProjectModal');
const ProjectRouter = express.Router();

ProjectRouter.get('/', async (req,res)=>{
    const project = await ProjectModal.find();
    res.json({"msg":"success","project":project})
})
ProjectRouter.post('/',async (req,res)=>{
    const project =await ProjectModal.create(req.body);
    res.json({"msg":"success"});
})
ProjectRouter.get('/:id',async (req,res)=>{
    const id = req.params.id
    const project =await ProjectModal.findById(id);
    res.json({"msg":"success","project":project});
})
ProjectRouter.put('/:id',async (req,res)=>{
    const id = req.params.id
    const project =await ProjectModal.findByIdAndUpdate(id,req.body);
    res.json({"msg":"success","project":project});
})
ProjectRouter.delete('/:id',async (req,res)=>{
    const id = req.params.id
    const project =await ProjectModal.findByIdAndDelete(id);
    res.json({"msg":"success"});
})
ProjectRouter.put('/status/:id', async (req, res) => {
  const { status } = req.body;

  await ProjectModal.findByIdAndUpdate(req.params.id, { status });
  res.json({ msg: "updated" });
});
module.exports= ProjectRouter;