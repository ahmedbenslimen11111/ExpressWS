 function workinghours(req,res,next) {
    const date=new Date()
    const day= date.getDay()
    const hours=date.getHours()
    if (day==6 || day==0|| hours>17 || hours<8) {
        return res.status(503).send("server is not work")
    }
   next()

}

module.exports=workinghours
