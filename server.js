const express=require("express")
const app=express()
const workinghours=require("./middlewares/workingHours")

app.set('view engine', 'pug')
app.use(express.static("public"))
app.use(workinghours)

app.get('/',(req,res)=>{
    res.render("home")
})
app.get('/contact',(req,res)=>{
    res.render('contact')
})
app.get('/service',(req,res)=>{
    res.render('service')
})


app.listen(3000,()=>console.log('server is running'))