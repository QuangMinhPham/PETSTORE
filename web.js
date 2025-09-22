const mysql= require('mysql2')
const express = require('express')
const web = express();

web.listen(3000, ()=>{
    console.log('Server is listening to port 3000....\n Node server running @ http://localhost:3000')
})

const connect= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Quangminh1@",
    database:"web",
    port: 3307
})

web.get('/public/home.html',(req,res)=>{
    const sql="select * from users_account";
    connect.query(sql,(err,results)=>{
        if(err) throw err;
        res.send(results);
    })
})