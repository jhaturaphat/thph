const {logDB} = require('../configs/databases');
const route = require('express').Router();
const authorize = require("../middleware/middleware.authorization");

const role = ["create","read","update","delete"];

route.get('/logs', (authorize(role)),
    (req, res)=> {
        logDB.query('SELECT NOW()',(error, result)=>{
            if(error){
                return res(error);
            }
            return res(result);
        });
    }
);

module.exports = route;

