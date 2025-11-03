const blogModel =  require('../models/blogModel')
const userModel = require('../models/userModel')
const mongoose =  require('mongoose')
exports.createBlogController = async(req,res)=>{
    try{
       const {title,description,image,user} = req.body
    //    Validation

     if(!title || !description || !image||!user){
         return res.status(400).send({
             message: 'Please provide all required fields.',
             success: false
         });
     }
     const exisitingUser = await userModel.findById(user)
     // validation
     if(!exisitingUser){
         return res.status(401).send({
             message: 'Invalid user.',
             success: false
         });
     }
     // New Blog
   

     const newBlog =  new blogModel({title, description, image, user})
     const session = await mongoose.startSession(); 
     session.startTransaction();
     await newBlog.save({session})
     exisitingUser.blogs.push(newBlog);
     await exisitingUser.save({session});
     await session.commitTransaction();
     await newBlog.save();
     res.status(201).send({
         message: 'New blog created successfully.',
         success: true,
         blog: newBlog
     });
        
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while creating a new blog.',
            success: false,
            error
        });
    }
}

// GET ALL BLOGS

exports.getAllBlogsController = async(req,res)=>{
    try{
        const blogs = await blogModel.find({}).populate("user")
        if(!blogs){
            return res.status(404).send({
                message: 'No blogs found.',
                success: false
            });
        }
        res.status(200).send({
            message: 'Blogs fetched successfully.',
            success: true,
            blogs
        });
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while getting all blogs.',
            success: false,
            error
        });
    }
}

//UPDATE BLOG

exports.updateBlogController = async(req,res) =>{
    try{
        const {id} = req.params
        const {title,description,image} = req.body
        const blog =  await blogModel.findByIdAndUpdate(
            id,
            {...req.body},
            {new: true}
        )
        return res.status(200).send({
            message: 'Blog updated successfully.',
            success: true,
            blog
        })
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while updating the blog.',
            success: false,
            error
        });
    }
}

// DELETE BLOG

exports.deleteBlogController = async(req,res) =>{
    try{
        const {id} = req.params
        const blog =  await blogModel.findByIdAndDelete(id)
        if(!blog){
            return res.status(404).send({
                message: 'Blog not found.',
                success: false
            });
        }
        res.status(200).send({
            message: 'Blog deleted successfully.',
            success: true,
            blog
        })
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while deleting the blog.',
            success: false,
            error
        });
    }
}

//USER SINGLE BLOG 

exports.singleBlogController = async(req,res)=>{
    try{
        const userBlog = await userModel.findById(req.params.id).populate("blogs")

        if(!userBlog){
            return res.status(404).send({
                message: 'Blogs Not Found with this Id',
                success: false
            });
        }
        return res.status(200).send({
            message: 'Blog fetched successfully.',
            success: true,
            userBlog
        })
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while getting the blog.',
            success: false,
            error
        });
    }
}


// GET SINGLE BLOG

exports.getSingleBlogController = async(req,res) =>{
    try{
        const blog = await blogModel.findById(req.params.id)

        if(!blog){
            return res.status(404).send({
                message: 'Blog not found.',
                success: false
            });
        }
        res.status(200).send({
            message: 'Blog fetched successfully.',
            success: true,
            blog
        })
    }
    catch(error){
        return res.status(500).send({
            message: 'An error occurred while getting the blog.',
            success: false,
            error
        });
    }
}   