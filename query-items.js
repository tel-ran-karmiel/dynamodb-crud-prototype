import "dotenv/config"


import {DynamoDBClient} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";
const client = new DynamoDBClient({region:"us-east-1"})
const docClient = DynamoDBDocumentClient.from(client)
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
async function queryByPkAndSkGreater(sensorId, min){
  console.log("Results of query by sensorId and timestamp greater than " + min)
const {Items} = await docClient.send(new QueryCommand({
    TableName: "sensors-probs",
    KeyConditionExpression: "sensorId = :pk AND #ts > :th", // pk is same as table PK
    ExpressionAttributeValues: {
      ":pk": sensorId,
      ":th": min
      
    },
    ExpressionAttributeNames: {
      "#ts": "timestamp"
    }
  }))
 console.log(Items)
}
async function queryByPkAndLsiBetween(sensorId, min, max){
  console.log(`Result of quesry by sensor ${sensorId} and value between ${min} and ${max}`)
const {Items} = await docClient.send(new QueryCommand({
    TableName: "sensors-probs",
    IndexName: "value-index",
    KeyConditionExpression: "sensorId = :pk AND #val BETWEEN :min AND :max", // pk is same as table PK
    ExpressionAttributeValues: {
      ":pk": sensorId,
      ":min": min,
      ":max": max
    },
    ExpressionAttributeNames: {
      "#val": "value"
    }
  }))
 console.log(Items)
}
async function main() {
  await queryByPk("126")
  await queryByPkAndSkGreater("126",1770200414624)
  await queryByPkAndLsiBetween("126",100, 150)
}
main().catch(err => {
  console.error("ERROR:", err);
});



