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

export const publishToQueue=async(queueName,data)=>{
    await channel.assertQueue(queueName,{durable:true});
    await channel.sendToQueue(queueName,Buffer.from(JSON.stringify(data)));
    console.log("Message sent to queue",queueName);
}

export const subscribeToQueue=async(queueName,callback)=>{
    await channel.assertQueue(queueName,{durable:true});
    channel.consume(queueName,async(msg)=>{
        await callback(JSON.parse(msg.content.toString()));
        await channel.ack(msg);
    })
}