var mongoose = require("mongoose");
mongoose.connect("mongodb+srv://abiyasregi1020_db_user:test@cluster0.b6dr9ii.mongodb.net/cusat?appName=Cluster0"

)
.then(()=>{
    console.log("connected to db")
})

.catch((err)=> {
    console.log(err);
});