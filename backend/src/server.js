require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`✅ SchemeSevak Backend running at ${address}`);
});