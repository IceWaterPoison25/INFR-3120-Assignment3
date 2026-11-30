let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Connect Router to Model
let People = require('../models/people');

/* READ Operation */
router.get('/',async(req,res,next) => {
    try {
        const Peoplelist = await People.find();
        res.render('People/list', {
            title:'People',
            Peoplelist:Peoplelist
        })
    } catch(err) {
        console.log(err);
        res.render('People/list',{
            error:'Error on Server'
        })
    }
});

/* CREATE Operation */
router.get('/add', async(req,res,next)=>{
    try {
        res.render('People/add',{
            title:'Add People'
        });

    } catch(err) {
        console.log(err);
        res.render('People/add',{
            error:'Error on Server'
        });
    }
        
});
router.post('/add', async(req,res,next)=>{
    try {
        let newPeople = People({
            "name": req.body.name,
            "description": req.body.description,
            "price": req.body.price,
            "email": req.body.email
        });
        People.create(newPeople).then(()=>{
            res.redirect('/people')
        });
    } catch(err) {
        console.error(err);
        res.render('People/list', {
            error: 'Error on Server'
        });
    }
});

/* UPDATE Operation */
router.get('/edit/:id', async(req,res,next)=>{
    try {
        const id = req.params.id;
        const peopleToEdit = await People.findById(id);
        res.render('People/edit',{
            title:'Edit People',
            People: peopleToEdit
        });
    } catch(err) {
        console.log(err);
        next(err);
    }    
});
router.post('/edit/:id', async(req,res,next)=>{
    try {
        let id = req.params.id;
        let updatedPeople = People({
            "_id":id,
            "name": req.body.name,
            "description": req.body.description,
            "price": req.body.price,
            "email": req.body.email
        })
        People.findByIdAndUpdate(id, updatedPeople).then(()=>{
            res.redirect('/people')
        })
    } catch(err) {
        console.error(err);
        res.render('People/list', {
            error:'Error on Server'
        });
    }
});

/* DELETE Operation */
router.get('/delete/:id', async(req,res,next)=>{
    try {
        let id = req.params.id;        
        People.deleteOne({_id:id}).then(()=>{
            res.redirect('/people')
        })
    } catch(err) {
        console.error(err);
        res.render('People/list', {
            error:'Error on Server'
        })
    }
});

module.exports = router;