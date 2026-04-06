import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        savedRoutes: [
            {
                origin: { type: String, required: true },
                destination: { type: String, required: true },
                name: { type: String },
                createdAt: { type: Date, default: Date.now }
            }
        ],
    },
    { timestamps: true}
);

userSchema.pre('save', async function(next){
    if(!this.isModified('password')){
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
});

//Compare password
userSchema.methods.matchPassword = async function(enteredPassword){
    return await bcrypt.compare(enteredPassword, this.password);
}

export default mongoose.model('User', userSchema);