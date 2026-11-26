const express = require("express");
const app =express();
const port = 8080;
let notes=[];
app.set("view engine","ejs");
app.get("/",(req,res)=>{
    res.render("index.ejs",{notes})
})
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.post("/notes", (req, res) => {
    let note = req.body.note;
notes.push(note);
res.redirect("/");
})
app.post("/delete/:id", (req, res) => {
    let id = req.params.id;

    notes.splice(id, 1);
    res.redirect("/");
})


app.listen(port,()=>{
    console.log("listening on port")
})
