import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();

//Middllware
app.use(express.json())
app.use(cors());

//mongoose
mongoose.connect("mongodb://127.0.0.1:27017/movie").then(() => {
    console.log("mongoose also have connected")
})

//connections
app.use(express.json());
app.use(cors());

// Get all
app.get("/hollywood", async(req, res) => {
    res.send(await User.find());
});

// Add
app.post("/hollywood", async(req, res) => {
    res.send(await User.create(req.body));
});

// Delete
app.delete("/hollywood/:id", async(req, res) => {
    res.send(await User.findByIdAndDelete(req.params.id));
});

// Edit (Update)
app.put("/hollywood/:id", async(req, res) => {
    res.send(await User.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

//schema
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    age: {
        type: Number,
    }

})
const User = mongoose.model("model", UserSchema)




app.listen(8080, () => {
    console.log("server have connected on port 8080 ")
})