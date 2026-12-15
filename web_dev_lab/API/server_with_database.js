const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const Post = require("./posts_schema");
const db = require("./database_connection");

console.log("Imported module:", db);
console.log("Module type:", typeof db);

const app = express();
app.use(express.json());


// Helper functions
function isValidText(text) {
    return typeof text === "string" && text.trim().length > 0;
}

async function findPost(req, res) {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            res.status(404).json({ error: "Post not Found" });
            return null;
        }

        return post;
    } catch (error) {
        res.status(400).json({ error: "Invalid post ID" });
        return null;
    }
}


// CREATE
app.post("/posts", async (req, res) => {
    const body = req.body || {};

    if (!isValidText(body.name) || !isValidText(body.content)) {
        return res.status(400).json({
            error: "name and content are required"
        });
    }

    const post = new Post({
        name: body.name,
        content: body.content
    });

    await post.save();



















    res.status(201).json(post);
});


// READ
app.get("/posts", async (req, res) => {
    const posts = await Post.find();
    res.send(posts);
});


// UPDATE
app.put(("/posts/:id"), async (req, res) => {
    const post = await findPost(req, res);
    if (!post) return

    const body = req.body || {};

    if (body.name === undefined && body.content === undefined) {
        return res.status(400).json({
            error: "name or content is required"
        });
    }

    if (body.name !== undefined && !isValidText(body.name)) {
        return res.status(400).json({
            error: "name can't be empty"
        });
    }

    if (body.content !== undefined && !isValidText(body.content)) {
        return res.status(400).json({
            error: "content can't be empty"
        });
    }

    if (body.name !== undefined) post.name = body.name;
    if (body.content !== undefined) post.content = body.content;

    await post.save();

    res.json(post);
});


// DELETE
app.delete("/posts/:id", async (req, res) => {
    try{
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                error: "Post not found"
            });
        }
        res.status(204).end();

    } catch(error){
        res.status(400).json({ error: "Invalid post ID" });
    }
});


// Connect to database, then start server
db()
    .then(() => {
        app.listen(3000, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch((error) => {
        console.log("Failed to start server:", error);
    });
