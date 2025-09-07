const express = require('express');
const router = express.Router();

const users = require('../models/Users');

router.post('/', async(req,res)=>{

   const data = req.body;
   console.log(data);
   const user= new users(data);
   const saved = await user.save();
    res.status(200).json(saved);
   
});


router.get('/', async(req,res)=>{

    const user = await users.find();
    res.status(200).json(user);
   
});

router.get('/:id', async(req,res)=>{

    const id = req.params.id;
    const user = await users.findById(id);
    res.status(200).json(user);
});

router.put('/:id', async(req,res)=>{

    const id = req.params.id;
    const data = req.body;
    const user = await users.findByIdAndUpdate(id, data, {new:true});
    res.status(200).json(user);
});

router.delete('/:id', async(req,res)=>{

    const id = req.params.id;
    const user = await users.findByIdAndDelete(id);
    res.status(200).json(user);
});

module.exports = router;