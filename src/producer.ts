import { kafka } from "./client"


// connect producer

async function main() {

  const producer = kafka.producer() // create producer
  await producer.connect()

  await producer.send({
    topic: "updates", // name of the topic sent the data to
    messages: [
      { value: JSON.stringify({ name: "john", msg: "some update" }) }
    ]
  })

  await producer.disconnect()

}

main()
