const express = require("express");
const connectDatabase = require("./database_conne");

const posts = require("./posts_schema");
const app = express();

app.use(express.json());


let nextPostId = 1;

function isValidText(text){
    return typeof text === "string" && text.trim().length > 0;
}

function findPost(req, res){
    const post = posts.find((post) => post.id === Number(req.params.id));
    if(!post){
        res.status(404).json({error: "Post not Found"});
        return null;
    }
    return post;
}

app.post("/posts", (req, res) => {
    const body = req.body || {};
    if(!isValidText(body.title) || !isValidText(body.content)){
        return res.status(400).json({error: "title and content are required"});
    }
    const post = {
        id: nextPostId++,
        title: body.title,
        content: body.content,
    };

    console.log(`Adding this new post ${JSON.stringify(post)}`);
    posts.push(post);
    console.log(`Posts: ${JSON.stringify(posts)}`);
    res.status(201).json(post);
});


app.get("/posts", (req, res) => {
    console.log(`Posts: ${JSON.stringify(posts)}`);
    res.json(posts);
});

app.put("/posts/:id", (req, res) => {
    const post = findPost(req, res);
    if(!post) return;
    const body = req.body || {};
    if(body.title === undefined && body.content === undefined){
        return res.status(400).json({error: "title or content is required"});
    }
    if(body.title !== undefined && !isValidText(body.title)){
        return res.status(400).json({error: "title can't be empty"});
    }
    if(body.content !== undefined && !isValidText(body.content)){
        return res.status(400).json({error: "content can't be empty"});
    }
    if(body.title !== undefined) post.title = body.title;
    if(body.content !== undefined) post.content = body.content;
    
    console.log(`Updated post: ${JSON.stringify(post)}`);
    res.json(post);
});


app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex((post) => post.id === Number(req.params.id));
    if(index === -1){
        return res.status(404).json({error: "Post not found"});
    }
    posts.splice(index, 1);
    console.log(`Deleted post: ${req.params.id}. Posts: ${JSON.stringify(posts)}`);
    res.status(204).end();
});


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});