import app from "./src/app.js";
import { connect } from "./src/broker/rabbit.js";
connect();
const port=3000|| process.env.PORT;
app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
})
