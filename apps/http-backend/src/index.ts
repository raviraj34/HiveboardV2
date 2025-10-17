import  express  from "express";
const app = express();
app.use(express.json());
const userrouter = require("./routes/user");
app.use("/user", userrouter);

app.listen(3000);