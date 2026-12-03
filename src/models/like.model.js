import mongoose, { Types } from "mongoose";

const likeSchema = new mongoose.Schema({
    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, 'User is required'],required: [true, 'User is required'],
    },
    post: {
        type: String,
        ref: "posts",
        required: [true, 'Post is required'],
    },

}, {
    timestamps: true
});

const likeModel = mongoose.model("likes", likeSchema);

export default likeModel;