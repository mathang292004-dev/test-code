// pages/api/test.js
export default function handler(req, res) {
  const userInput = req.query.name;
  res.send("<h1>" + userInput + "</h1>");
}