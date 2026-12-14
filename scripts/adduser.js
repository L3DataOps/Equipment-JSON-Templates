const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcrypt");

async function seedUsers() {
  const client = new MongoClient("mongodb://127.0.0.1:27017");
  await client.connect();
  const db = client.db("test2");

  const users = [
    
    // *****************************************************************************  TEMPLATE  ************************************************************************
    // { username: "", password: await bcrypt.hash("password", 10), role: "admin/noc/vendortech", firstname: "", lastname: "", email: "" ,company:new ObjectId(""), imagePath: null},

    
    { username: "swilliams", password: await bcrypt.hash("password", 10), role: "noc", firstname: "Steve", lastname: "Williams", phone: "", email: "Steve.A.Williams@L3Harris.com", company: new ObjectId("6a57880e7d89a2c17023ff62"), imagePath: null },
    { username: "bwilson", password: await bcrypt.hash("password", 10), role: "noc", firstname: "Bruce", lastname: "Wilson", phone: "", email: "Bruce.Wilson@L3Harris.com", company: new ObjectId("6a57880e7d89a2c17023ff62"), imagePath: null }
  ];

  await db.collection("users").insertMany(users);
  console.log("Users inserted");

  await client.close();
}

seedUsers().catch(console.error);