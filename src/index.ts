import { kafka } from "./client"

// admin to create create topics
// if not intialized while sending message from producer . it automatically creates one. (set in config)``

async function main() {

  const admin = kafka.admin()

  console.log("connection")
  await admin.connect() // connect the admin


  await admin.createTopics({ // will return true if created . false if already exist
    topics: [
      {
        topic: "updates", // topic name . u can create many topics (example one for users updates and other for temp readings) 
        numPartitions: 2 // two partions in topic 'updates'. One topic can have many partions to divide data into based ur filters
      }
    ]
  })


  await admin.disconnect() // disconnect when u r done

  console.log("disconnected")
}

main()

