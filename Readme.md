# kafka-test

basic kafka app to undestand how kafkfa works using kafkajs client

<u><h3 style="">Before starting</h3></u>

I tested this in Nodejs. If you're using `Bun`, u might time face this
warning:

```TimeoutNegativeWarning: -1774623715033 is a negative number.```

The code still works and logs are correct, but you can suppress it using: 

```
process.on("warning", (warning) => {
  if (warning.name === "TimeoutNegativeWarning") return
  console.warn(warning)
})
```
Or alternatively just use Node 

## what this does

- producer sends messages to a topic
- topic has multiple partitions
- consumers read messages using consumer groups

![Diagram](./assets/diagram2.png)


## Concepts

- producer → topic → partitions
- consumer groups
- partition assignment
- idle consumers when no. of partitions < no. of consumers in same consumer
    group

## Setup

1. Start kafka (using docker)

    - Pull the kafka image
    ```bash 
    docker pull apache/kafka:4.2.0
    ``` 
      or
    - Pull + run container 
    ```bash
    docker run -p 9092:9092 apache/kafka:4.2.0
    ``` 

     or

    - follow the quickstart 
    
    https://kafka.apache.org/quickstart/#using-jvm-based-apache-kafka-docker-image

2. Clone the repo 
    ```bash
    git clone https://github.com/cell0901/kafka-demo.git
    ```
3. Install deps `npm install`

## Running
1. Compile `tsc -b`
2. Run `node dist/index.js` to create the topic in kafka using admin instance
3. Run `node dist/consumer.js` in seperate terminal to start consumer instance to read the messages from topic
4. Now run `node dist/producer.js` to send data/message to the topic. While checking the other terminal with consumer instance opened. You will see logs appearing

    **<u>Notes</u>**
    - In this code we dont pass any partition number so kafka uses round robin to distribute the data.
    - One partition is consumed by only one consumer in a group
    - Multiple consumer groups can read the same data

