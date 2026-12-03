import postModel from "../models/post.model.js";
import commentModel from "../models/comment.model.js";
import likeModel from "../models/like.model.js";


// -----   /api/posts (a user can create a post, with post method)
export const createPost = async (req, res) => {
    const user = req.user;
    const caption = req.body.caption;
    const files = req.files;

    console.log("user: ", user);
    console.log("caption: ", caption);
    console.log("file", files);
    
    const media = files.map(file => {
        return {
            url: `/uploads/${file.filename}`,
            mediaType: file.mimetype.startsWith('image/') ? 'image': 'video'
        };

    });

    const userPost = await postModel.create({
        user: user.id,
        caption: caption,
        media: media
    });

    res.status(201).json({
        message: "Post create successfully",
        data: {
            userPost
        }
    })

};


// -----   /api/posts (a user can gets our all posts )
export const getPosts = async (req, res) => {
    const user =req.user;
    const posts = await postModel.find({user: user.id});

    res.status(200).json({
        message: "Posts featch successfully",
        data: {
            posts
        }
    })

};


// -----   /api/posts/:userId  (a user gets all post of a person)
export const getUserPosts = async (req, res) => {
    const userId = req.params.userId;
    const posts = await postModel.find({user: userId}).populate("user", "_id username");

    res.status(200).json({
        message: "Posts fetched successfully ",
        data: {
            posts
        }
    });
};


// -----  /api/posts/comment/:postId  (someone can comment on a particular post)
export const commentOnPost = async (req, res) => {
    const {content} = req.body;
    const user = req.user;
    const postId = req.params.postId;

    const post = await postModel.find({postId});

    if(!post) {
        return res.status(404).json({message: "Post not found"})
    };

    const comment = await commentModel.create({
        user: user.id,
        post: postId,
        content: content 
    })

    res.status(200).json({
        message: "comment added successfully",
        data: {
            comment
        }
    });

};


// -----  /api/posts/comment/:postId/:commentId (replay on comment)
export const replayOnComment = async (req, res) => {
    const {content} = req.body;
    const user = req.user;
    const postId = req.params.postId;
    const parentCommentId = req.params.commentId;

    const post = await postModel.find({postId});

    if(!post) {
        return res.status(404).json({message: "User not found"});
    };

    const parentComment = await commentModel.findOne({
        _id: parentCommentId,
        post: postId
    });

    if(!parentComment) {
        return res.status(404).json({message: "comment not found"})
    };

    const comment = await commentModel.create({
        user: user.id,
        post: postId,
        content: content,
        parentComment: parentCommentId,
    });

    res.status(200).json({
        message: "Replay added successfully",
        data: {
            comment
        }
    });

};


// -----  /api/posts/comment/:postId  (read all comments on a post)
export const viewAllComment = async (req, res) => {
    const postId = req.params.postId;

    const post = await postModel.find({postId});
    if(!post) {
        return res.status(404).json({message: "Post not found"})
    };

    const comments = await commentModel.find({
        post: postId,
        parentComment: null,
    });

    res.status(200).json({
        message: "comment featch successfully",
        data: {
            comments
        }
    });
};


// -----  /api/posts/comment/:postId/:commentId  (get replay comment)
export const viewReplayComment = async (req, res) => {
    const postId = req.params.postId;
    const parentCommentId = req.params.commentId;

    const post = await postModel.find({postId});
    if(!post) {
        return res.status(404).json({message: "User not found"})
    };

    const parentComment = await commentModel.findOne({
        _id: parentCommentId,
        post: postId,
    });

    if(!parentComment) {
        return res.status(404).json({message: "Comment not found"})
    };

    const replies = await commentModel.find({
        post: postId,
        parentComment: parentCommentId
    });

    res.status(200).json({
        message: "replay comment fetch successfully",
        data: {
            replies
        }
    })

};


// -----  /api/posts/like/:postId  (like on post)
export const likeOnPost = async (req, res) => {
    const user = req.user;
    const postId = req.params.postId;

    const post = await postModel.find({postId});
    if(!post) {
        return res.status(404).json({message: "Post not found"})
    };

    const isAlreadyLiked = await likeModel.findOne({
        user: user.id,
        post: postId,
    });

    if(isAlreadyLiked) {
        await likeModel.findByIdAndDelete(isAlreadyLiked._id);

        return res.status(200).json({
            message: "post Unlike successfully",
            data: {
                isLiked: false,
                likeId: isAlreadyLiked._id
            }
        });
    };

    const like = await likeModel.create({
        user: user.id,
        post: postId
    });

    res.status(201).json({
        message: "post likes successfully",
        data: {
            isLiked: true,
            likeId: like._id,
        }
    });

};