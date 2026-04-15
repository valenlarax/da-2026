import express from "express";
import { configureRouter } from './infraestructure/router.js';

const app = express();
const PORT = 3000;

configureRouter(app);

app.listen(PORT, () => {
console.log("server is running on http://localhost:3000");
})