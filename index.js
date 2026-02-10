const express = require("express");
const axios = require("axios");
require("dotenv").config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
const EMAIL = "tushar1310.be23@chitkara.edu.in";
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});
function getFibonacci(n) {
  let a = 0, b = 1;
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
}
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL
      });
    }
    const key = keys[0];
    let data;
    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(body.fibonacci)) throw new Error();
        data = getFibonacci(body.fibonacci);
        break;
        case "prime":
        if (!Array.isArray(body.prime)) throw new Error();
        data = body.prime.filter(isPrime);
        break;
        case "lcm":
        if (!Array.isArray(body.lcm)) throw new Error();
        data = body.lcm.reduce((a, b) => lcm(a, b));
        break;
        case "hcf":
        if (!Array.isArray(body.hcf)) throw new Error();
        data = body.hcf.reduce((a, b) => gcd(a, b));
        break;
        case "AI":
        if (typeof body.AI !== "string") throw new Error();
        const aiResponse = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            contents: [{ parts: [{ text: body.AI }] }]
          }
        );
         data = aiResponse.data.candidates[0].content.parts[0].text
          .trim()
          .split(" ")[0];
        break;
        default:
        throw new Error();
    }res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: data
    });
}catch (err) {
    res.status(400).json({
      is_success: false,
      official_email: EMAIL});
  }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
