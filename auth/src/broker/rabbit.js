import amqp from 'amqplib';
let channel,connection;
export async function connect() {
    try {
        connection=await amqp.connect(process.env.RABBITMQ_URI);
        channel=await connection.createChannel();
        console.log("Connected to rabbitmq");
    } catch (error) {
        console.error(error);
    }
};
export const publishtToQueue=async(queueName,data)=>{
    await channel.assertQueue(queueName,{durable:true});
    await channel.sendToQueue(queueName,Buffer.from(JSON.stringify(data)));
    console.log("Message sent to queue",queueName);
}