import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import indexRouter from "./routers/index.route.js";


const app = express();

app.use(cookieParser());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.static('public'));

app.use("/api", indexRouter)

export default app;