const { DynamoDBClient, ScanCommand } = require("@aws-sdk/client-dynamodb");

const db = new DynamoDBClient({});

exports.handler = async () => {
    const data = await db.send(new ScanCommand({
        TableName: process.env.TABLE_NAME
    }));

    const items = data.Items.map(i => ({
        id: i.id.S,
        name: i.name.S,
        email: i.email.S,
        country: i.country.S,
        message: i.message.S,
        createdAt: i.createdAt.S
    }));

    return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items)
    };
};
