const mysql = require('mysql2')
const express = require('express')
const app = express();

app.listen(3000, ()=>{
    console.log('Sercer is listening to port 3000....')
})

const connect= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Quangminh1@",
    database:"web",
    port:3307
})


app.get('/database',(req,res)=>{
    const sql= "select * from users_account";
    connect.query(sql,(err,results)=>{
        if(err) throw err;  
        res.send(results);
    })
})