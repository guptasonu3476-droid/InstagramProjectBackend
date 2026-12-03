import mongoose from "mongoose";


const postSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, 'User is required'],
    },
    media: [ {
        url: {
            type: String,
            required: [true, 'media url is required'],
        },
        mediaType: {
            type: String,
            enum: ['image', 'video'],
            required: [true, 'media Type is required'],
        }
    }],
    caption: {
        type: String,
        required: [true, 'caption is required'],
        trim: true,
        maxlength: [2000, 'Caption cannot exceed 2000 charactores']
    },

});

const postModel = mongoose.model("posts", postSchema);

export default postModel;
