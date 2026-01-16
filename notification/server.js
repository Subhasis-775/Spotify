import app from "./src/app.js";
import startListener from "./src/broker/listner.js";
import { connect } from "./src/broker/rabbit.js";
const port=process.env.PORT||3001;
async function  bootstrap() {
    await connect();
    await startListener();
}
bootstrap();
app.listen(port,()=>{
    console.log(`app is running on port ${port}`);
})
