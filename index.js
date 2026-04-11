const express=require("express");
const app=express();
let port = 8080;
let path=require("path");


const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override")
app.use(methodOverride("_method"));

app.use(express.urlencoded({extended:true}))

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        username: "Piyush",
        content:"I love Coding and webdevlopment",
        id:uuidv4(),
    },
    {
        username: "Saket",
        content:"I love being practical in my life",
        id:uuidv4(),
    }
];

// app.get("/posts",(req,res)=>{
//     res.send("serving working well")
// });

app.get("/posts",(req,res)=>{
    res.render("posts",{ posts: posts });
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    posts.push({username,content,id})
   
    res.redirect("/posts")
})
app.get("/",(req,res)=>{
    res.send("Server running");
});
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    
    let post = posts.find(p => p.id === id);

    if(!post){
        return res.send("Post not found ❌");
    }

    res.render("show",{ post: post });
});

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let {content}=req.body;

    let post = posts.find( p=> p.id === id);

    if(!post){
        return res.send("Post not found ❌");
    }

    post.content = content;

    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post = posts.find(p => p.id === id);
    res.render("edit.ejs",{post:post})
    
    
});

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");
})
app.listen(port,()=>{
    console.log("Listening to port: 8080");
})
 
