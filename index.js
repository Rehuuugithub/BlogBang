import express from "express";
import path from "path";

const port = 3000;

const app = express();
app.set("view engine", "ejs");

let blogs = [];
let  nextId = 1;

app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.urlencoded({extended : true}));



app.get("/", (req,res) =>{
    res.render("index");
});


app.get("/compose", (req,res) =>{
    res.render("compose");
});

app.post("/compose",(req,res) =>{
    const newBlog = {
        id : nextId,
        title: req.body.title,
        content: req.body.content
    }
    nextId++;
    blogs.push(newBlog)
    res.redirect("/blogs");
})

app.route("/blogs").get((req,res) =>{
    res.render("blogs",{
        blogs : blogs.length > 0 ? blogs : "No "
    });
});

app.route("/delete/:id").get((req,res) =>{
    const deleteID = parseInt(req.params.id);
    blogs = blogs.filter((blog, index) =>{
         return index !== deleteID;
    });
    res.redirect("/blogs");
});

app.get("/edit/:id", (req,res) =>{
    const id = parseInt(req.params.id);
    const blog = blogs.find(blog => blog.id === id);

    if(!blog){
        return res.redirect("/blogs");
    }
    res.render("edit", {blog});
});


app.post("/edit/:id", (req,res) =>{
    const id = parseInt(req.params.id);
    const blog = blogs.find(blog => blog.id === id);

    if(!blog){
        return res.redirect("blogs");
    }

    blog.title = req.body.title;
    blog.content = req.body.content;

    res.redirect("/blogs");
})

app.listen(port, () =>{
    console.log(`Listenig on port ${port}`);
});
