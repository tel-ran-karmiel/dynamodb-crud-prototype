import "dotenv/config"


import {DynamoDBClient} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
const client = new DynamoDBClient({region:"us-east-1"})
const docClient = DynamoDBDocumentClient.from(client)
async function updateItem(sensorId, timestamp, newValue){
const params = {
    TableName: "sensors-probs",
    Key: {
      sensorId,     // partition key
      timestamp,  // sort key (omit if table has none)
    },
    UpdateExpression: `
    SET #val = :newVal
    `,
    ConditionExpression: "attribute_exists(sensorId) AND attribute_exists(#ts)",
    ExpressionAttributeNames: {
      "#val": "value",
      "#ts": "timestamp"

    },
    ExpressionAttributeValues: {
      ":newVal": newValue
    }

  };
  const {Item} = await docClient.send(new UpdateCommand(params))
  if(Item) {
    console.log(Item)
  } else {
    console.log(`Item with sensorId ${sensorId} and timestamp ${timestamp}`)
  }
}
async function queryByPk(sensorId){
  console.log("Results of query by sensorId:" + sensorId)
const {Items} = await docClient.send(new QueryCommand({
    TableName: "sensors-probs",
    KeyConditionExpression: "sensorId = :pk", // pk is same as table PK
    ExpressionAttributeValues: {
      ":pk": sensorId,
    }
  }))
 console.log(Items)
}
async function main() {
  await updateItem("126", 1770200105682, 200)
  await queryByPk("126")
  
}
main().catch(err => {
  console.error("ERROR:", err);
});


