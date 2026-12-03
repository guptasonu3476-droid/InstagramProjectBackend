import app from "./src/app.js";
import connectToDb from "./src/config/db.js";

connectToDb();

app.listen(3007, () => {
    console.log("seerver is running on port 3007");   
});