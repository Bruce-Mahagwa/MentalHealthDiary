const fs = require("fs");
const path = require("path");

const filePath = path.join(
  __dirname,
  "../node_modules/buffer-equal-constant-time/index.js"
);

let content = fs.readFileSync(filePath, "utf8");

content = content.replace(
  "var SlowBuffer = require('buffer').SlowBuffer;",
  "var SlowBuffer = require('buffer').SlowBuffer || Buffer;"
);

fs.writeFileSync(filePath, content);

console.log("Applied Node.js compatibility fix.");