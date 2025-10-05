// const express = require("express")
// const cors = require("cors")
// const mongoose = require("mongoose")
// // const dotenv = require("dotenv")
// // const bodyParser = require("body-parser")
// const app = express()


// const Routes = require("./routes/route.js")

// dotenv.config();


// // const PORT = process.env.PORT || 5000

// // dotenv.config();

// // app.use(bodyParser.json({ limit: '10mb', extended: true }))
// // app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }))

// app.use(express.json({ limit: '10mb' }))
// app.use(cors())

// mongoose
//     .connect("mongodb://localhost:27017/student-db", {
//         useNewUrlParser: true,
//         useUnifiedTopology: true
//     })
//     .then(console.log("Connected to MongoDB"))
//     .catch((err) => console.log("NOT CONNECTED TO NETWORK", err))

// app.use('/', Routes);

// app.listen(PORT, () => {
//     console.log(`Server started at port no. ${PORT}`)
// })





const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); // ✅ Correct way to load .env variables
// const bodyParser = require("body-parser");

const app = express();
const Routes = require("./routes/route.js");

// ✅ Default to 5000 if not set in .env
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(cors());

// ✅ Correct placement of console.log (inside .then callback)
mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.log("❌ NOT CONNECTED TO NETWORK", err));

// Routes
app.use('/', Routes);

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server started at port no. ${PORT}`);
});
