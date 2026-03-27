import { kafka } from "./client"


const consumer = kafka.consumer({ groupId: "test-group" }) //  every consumer should have atleast one consumer group id
// every consumer group can have many consumer running to get the data


async function main() {

  await consumer.connect()

  await consumer.subscribe({ topic: "updates", fromBeginning: true }) // in the stream append. start reading from beginning


  // consumer running continously to do whatever with the data
  await consumer.run({
    eachMessage: async ({ message }) => { // consist topic message partition

      console.log(`${message.value?.toString()}`)
    }
  })
}


main()
