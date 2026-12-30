const express = require("express");
const cors = require("cors");
const Post = require("./posts_schema");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

function isValidText(text) {
    return typeof text === "string" && text.trim().length > 0;
}

async function findPost(req, res) {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            res.status(404).json({ error: "Post not found" });
            return null;
        }

        return post;
    } catch (error) {
        res.status(400).json({ error: "Invalid post ID" });
        return null;
    }
}

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.post("/posts", async (req, res) => {
    const body = req.body || {};

    if (!isValidText(body.name) || !isValidText(body.content)) {
        return res.status(400).json({ error: "name and content are required" });
    }

    const post = new Post({ name: body.name, content: body.content });
    await post.save();
    res.status(201).json(post);
});

app.get("/posts", async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});

app.put("/posts/:id", async (req, res) => {
    const post = await findPost(req, res);
    if (!post) return;

    const body = req.body || {};

    if (body.name === undefined && body.content === undefined) {
        return res.status(400).json({ error: "name or content is required" });
    }

    if (body.name !== undefined && !isValidText(body.name)) {
        return res.status(400).json({ error: "name can't be empty" });
    }

    if (body.content !== undefined && !isValidText(body.content)) {
        return res.status(400).json({ error: "content can't be empty" });
    }

    if (body.name !== undefined) post.name = body.name;
    if (body.content !== undefined) post.content = body.content;

    await post.save();
    res.json(post);
});

app.delete("/posts/:id", async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({ error: "Post not found" });
        }

        res.status(204).end();
    } catch (error) {
        res.status(400).json({ error: "Invalid post ID" });
    }
});

module.exports = app;
