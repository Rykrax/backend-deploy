import express from 'express'
import 'dotenv/config'

const app = express();
const port = process.env.PORT || 8070;

app.get("/", (req, res) => {
    res.send({
        status: 200,
        message: "Test API"
    });
})

app.get("/user", (req, res) => {
    res.send({
        status: 200,
        message: "Get user"
    });
})

app.get("/users", (req, res) => {
    res.send({
        status: 200,
        message: "Get users"
    });
})

app.listen(port, () => {
    console.log(`App running on port: ${port}`);
})


