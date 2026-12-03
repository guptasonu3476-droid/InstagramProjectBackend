import { Router } from "express";
import multer from "multer";
import { authenticate } from "../middlewares/auth.middleware.js";

import { createPost, getPosts, getUserPosts, commentOnPost, replayOnComment, viewAllComment, viewReplayComment, likeOnPost } from "../controllers/post.controller.js";


const storage = multer.diskStorage({
    destination: function(req, res, cb) {
        cb(null, 'public/uploads/')
    },
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname)
    }
});

const upload = multer({storage: storage});

const router = Router();

// -----   /api/posts (post something like videos & images)
router.post("/", authenticate, upload.array('file', 10), createPost);

// -----   /api/posts  (get my all posts)
router.get("/", authenticate, getPosts);

// -----   /api/posts/:UserId  (get all posts of a particular user)
router.get("/:userId", authenticate, getUserPosts);

// -----  /api/posts/comment/:postId  (some one can comment on post)
router.post("/comment/:postId", authenticate, commentOnPost);

// -----  /api/posts/comment/:postId/:commentId (replay on comment)
router.post("/comment/:postId/:commentId", authenticate, replayOnComment);

// -----  /api/posts/comment/:postId  (view all comment on a post)
router.get("/comment/:postId", authenticate, viewAllComment)

// -----  /api/posts/comment/:postId/:commentId  (get replay comment)
router.get("/comment/:postId/:commentId", authenticate, viewReplayComment)

// -----  /api/posts/like/:postId  (like on post)
router.post("/like/:postId", authenticate, likeOnPost)


export default router;