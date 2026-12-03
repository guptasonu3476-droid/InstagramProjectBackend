import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const authSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'user name is required'],
        unique: [true, 'User name must be unique'],
        trim: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: [true, 'email must be required'],
        unique: [true, 'User email must be unique'],
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, 'password must be required'],
        trim: true,
        minlength: [6, 'Password must be at least 6 characters long']
    }
});

authSchema.pre("save", async function () {
    if(this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    };
});

authSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
}

const authModel = mongoose.model("users", authSchema);

export default authModel;