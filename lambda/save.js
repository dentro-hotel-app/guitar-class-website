const { DynamoDBClient, PutItemCommand } = require("@aws-sdk/client-dynamodb");
const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");
const { v4: uuidv4 } = require("uuid");

const db = new DynamoDBClient({ region: "ap-south-1" });
const ses = new SESClient({ region: "ap-south-1" });

exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body);

        // 🔥 VALIDATION — Prevent empty strings
        if (!body.name || !body.email || !body.country || !body.message) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "All fields are required" })
            };
        }

        const id = uuidv4();
        const timestamp = new Date().toISOString();

        const item = {
            id: { S: id },
            name: { S: body.name },
            email: { S: body.email },
            country: { S: body.country },
            message: { S: body.message },
            createdAt: { S: timestamp }
        };

        // 🔥 Save to DynamoDB
        await db.send(
            new PutItemCommand({
                TableName: process.env.TABLE_NAME,
                Item: item
            })
        );

        // 🔥 Send email notification
        await ses.send(
            new SendEmailCommand({
                Destination: {
                    ToAddresses: [process.env.EMAIL_TO]
                },
                Message: {
                    Body: {
                        Text: {
                            Data: `New enquiry received:\n\nName: ${body.name}\nEmail: ${body.email}\nCountry: ${body.country}\nMessage: ${body.message}`
                        }
                    },
                    Subject: { Data: "New Guitar Class Enquiry" }
                },
                Source: process.env.EMAIL_TO
            })
        );

        return {
            statusCode: 200,
            body: JSON.stringify({ message: "Submitted successfully" })
        };

    } catch (err) {
        console.error(err);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: "Internal Server Error", details: err.message })
        };
    }
};
