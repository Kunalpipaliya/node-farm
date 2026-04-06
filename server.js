const express=require('express')
const app=express()
const fs=require('fs')
const readFile=JSON.parse(fs.readFileSync('dev-data/data.json','utf-8'))


app.get('/',(req,res)=>{
    res.render('overview.ejs',{readFile})
})


app.get('/product/:productId',(req,res)=>{
    const id=req.params.productId
    const pro=readFile.find((r)=>r.id==id)
    
    res.render('product.ejs',{pro})
})

app.listen(3000)