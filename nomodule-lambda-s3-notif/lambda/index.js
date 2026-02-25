exports.handler = async (event) => {
  console.log("An S3 event received:", JSON.stringify(event, null, 2));

  try {
    const record = event.Records[0];
    const bucket = record.s3.bucket.name;
    const key = decodeURIComponent(record.s3.object.key.replace(/\+/g, " "));

    /*
    In your Lambda function code, use the standard logging mechanism for the runtime (e.g., console.log in Node.js, print or logging module in Python). 
    These logs are automatically captured and sent to CloudWatch Logs.
    */

    console.log(`File uploaded key: ${key} to bucket: ${bucket}`);

    // You can add further processing logic here, e.g., read the file from S3 if needed

    return {
      statusCode: 200,
      body: `Processed file ${key} from bucket ${bucket}`,
    };
  } catch (err) {
    console.error("Error processing S3 event:", err);
    throw err;
  }
};
