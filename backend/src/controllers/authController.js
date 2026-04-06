import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

export const registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body;
        // Log non-sensitive registration attempt details to help debugging
        console.log('Register attempt:', { name, email });
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' });
        }
        const userExists = await User.findOne({ email });

        if(userExists){
            return res.status(400).json({ message: 'User already Exists' });
        }

        const user = await User.create({ name, email, password });
        
        res.status(201).json({
            message: 'User registered successfully',
            token: generateToken(user._id),
            user,
        });
    }catch(error){
        console.error('Register Error:', error);
        res.status(500).json({ message: error.message || "Server Error" })
    }
};


export const loginUser = async(req, res) => {
    try{
        const { email, password } = req.body;

        // Log non-sensitive login attempt details to help debugging
        console.log('Login attempt:', { email });

        const user = await User.findOne({ email });

        if(user && (await user.matchPassword(password))){
            res.json({
                message: "login successful",
                token: generateToken(user._id),
                user,
            });
        }else{
            res.status(401).json({ message: "Invalid email or password" });
        }
    }
    catch(error){
        console.error('Login Error:', error);
        return res.status(500).json({ message: error.message || 'Server Error' });
    }
}

export const getProfile = async (req, res) => {
    try {
        // `protect` middleware attaches `req.user`
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json({ user: req.user });
    } catch (error) {
        console.error('GetProfile Error:', error);
        res.status(500).json({ message: error.message || 'Server Error' });
    }
};

// Saved routes handlers
export const getSavedRoutes = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('savedRoutes');
        return res.json({ savedRoutes: user.savedRoutes });
    } catch (error) {
        console.error('GetSavedRoutes Error:', error);
        return res.status(500).json({ message: error.message || 'Server Error' });
    }
};

export const addSavedRoute = async (req, res) => {
    try {
        const { origin, destination, name } = req.body;
        if (!origin || !destination) {
            return res.status(400).json({ message: 'origin and destination are required' });
        }

        const user = await User.findById(req.user._id);
        user.savedRoutes.push({ origin, destination, name });
        await user.save();

        return res.status(201).json({ savedRoutes: user.savedRoutes });
    } catch (error) {
        console.error('AddSavedRoute Error:', error);
        return res.status(500).json({ message: error.message || 'Server Error' });
    }
};

export const deleteSavedRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(req.user._id);
        user.savedRoutes = user.savedRoutes.filter((r) => r._id.toString() !== id);
        await user.save();
        return res.json({ savedRoutes: user.savedRoutes });
    } catch (error) {
        console.error('DeleteSavedRoute Error:', error);
        return res.status(500).json({ message: error.message || 'Server Error' });
    }
};