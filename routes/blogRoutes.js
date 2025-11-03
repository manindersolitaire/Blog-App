const express = require('express');
const { createBlogController, getAllBlogsController, updateBlogController, deleteBlogController, singleBlogController, getSingleBlogController } = require('../controllers/blogController');

const router =  express.Router();

// Routes

// GET || ALL BLOGS

router.get("/all-blog",getAllBlogsController)

// POST || CREATE BLOG

router.post("/create-blog",createBlogController)

// PUT || UPDATE BLOG

router.put("/update-blog/:id",updateBlogController)

// DELETE || DELETE BLOG

router.delete("/delete-blog/:id",deleteBlogController)


// GET || USER BLOG

router.get("/user-blog/:id",singleBlogController)

// GET || SINGLE BLOG

router.get("/get-blog/:id",getSingleBlogController)

module.exports = router;