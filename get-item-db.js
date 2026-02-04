import "dotenv/config"


import {DynamoDBClient} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";
const client = new DynamoDBClient({region:"us-east-1"})
const docClient = DynamoDBDocumentClient.from(client)
async function getItem(sensorId, timestamp){
const params = {
    TableName: "sensors-probs",
    Key: {
      sensorId,     // partition key
      timestamp,  // sort key (omit if table has none)
    },
  };
  const {Item} = await docClient.send(new GetCommand(params))
  if(Item) {
    console.log(Item)
  } else {
    console.log(`Item with sensorId ${sensorId} and timestamp ${timestamp}`)
  }
}
getItem("126",1770200113345).catch(err => {
  console.error("ERROR:", err);
});

