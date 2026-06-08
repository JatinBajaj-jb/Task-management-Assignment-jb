import express from "express";
import cors from "cors";
import bcrypt from "bcrypt"
import mongoose from "mongoose";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";


import User from "./models/users.js"
import Task from "./models/task.js"

const port = 3000;
const app = express();

dotenv.config();

app.use(express.json());
app.use(cors());

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

const authMiddleware=(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;

        if(!authHeader){
            return res.status(401).json({
                success:false,
                message:"Invalid token",
            });
        }
        const token=authHeader.split(" ")[1];
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user=decoded;
        next();
    }
    catch(err){
        return res.status(401).json({
            success:false,
            message:"Invalid token",
        });
    }
}

connectDB();

const adminMiddleware=(req,res,next)=>{
    if(req.user.role !=="admin"){
        return res.status(403).json({
            success:false,
            message:"Access denied",
        })
    }
    next();
}

app.get('/', (req, res) => {
    res.send("Hello user");
})


app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password required"
        });
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(404).json({
            status: false,
            message: "User not found"
        })
    }
    console.log(user);

    const isMatching = await bcrypt.compare(password, user.hashPassword);

    console.log(isMatching);
    if (!isMatching) {
        return res.status(401).json({
            status: false,
            message: "password not matched"
        })
    }
    const token = jwt.sign({
        UserId: user._id,
        email: user.email,
        role: user.role
    },

        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    )

    res.json({
        status: true,
        token,
        message: "User logged in successfully"
    })

});

app.post('/register', async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
        return res.status(400).json({
            success: false,
            message: "Email and password required"
        })
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const existingUser = await User.findOne({
        email
    });

    if (existingUser) {
        console.log("user already exit");
        return res.status(400).json({
            success: false,
            message: "User already exists"
        });
    }
    const user = new User({
        email,
        hashPassword: hashPassword,
        role: role
    });


    await user.save();
    console.log(user);

    res.json({
        success: true,
        message: "Register request received",
    });

})

app.post('/task', authMiddleware ,adminMiddleware, async (req, res) => {
    try {
        const {title, desc} = req.body;

        if (!title || !desc) {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials"
            })
        }
        const task = new Task({
            title: title,
            desc: desc,
            createdBy: req.user.email
        })
        await task.save();
        console.log(task);
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    }
    catch (err) {
        return res.status(400).json({
            success: false,
            message: err.toString()
        })
    }
})

app.get("/task", authMiddleware, async (req, res) => {
    try {
        const tasks = await Task.find({
            createdBy: req.user.email
        }).sort({
            createdAt: -1
        });
        console.log(req.token);
        return res.status(200).json({
            success: true,
            tasks
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.delete("/task/:id",authMiddleware,adminMiddleware, async (req, res) => {
        try {
            const {id } = req.params;
            console.log(id);

            await Task.findByIdAndDelete(id);

            return res.status(200).json({
                success: true,
                message: "Task deleted"
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }
);

app.put("/task/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, desc } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            {
                title,
                desc
            },
            {
                new: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.listen(port, () => {
    console.log("server is running at http://127.0.0.1:3000");
    console.log("MongoDb v:" + mongoose.version);

})