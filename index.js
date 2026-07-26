
require ('node:dns').setServers(['1.1.1.1','8.8.8.8'])
require('dotenv').config()
const express = require ('express')
const mongoose = require ('mongoose')
const dbConnection=require('./config/dbConnection')

const app = express()


dbConnection()
console.log(process.env)

app.use(express.json())



app.get('/',(req,res)=>{
    res.send('hello developers you are better then argentina')
})
app.listen(5000,()=>{
console.log('server is running')
}
)

