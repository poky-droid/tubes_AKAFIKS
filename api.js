const express = require("express");
const app = express();

app.use(express.json());

// Enable CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// ITERATIF
function investmentIterative(initial, rates) {
  let amount = initial;
  for (let r of rates) {
    amount += amount * r;
  }
  return amount;
}

// REKURSIF
function investmentRecursive(amount, rates, year = 0) {
  if (year === rates.length) return amount;
  const newAmount = amount + (amount * rates[year]);
  return investmentRecursive(newAmount, rates, year + 1);
}

// ENDPOINT API
app.post("/calculate", (req, res) => {
  const { initial, rates } = req.body;

  if (!initial || !rates || !Array.isArray(rates)) {
    return res.status(400).json({ error: "Input tidak valid" });
  }

  // Timer iteratif
  const iterStart = performance.now();
  const iterResult = investmentIterative(initial, rates);
  const iterEnd = performance.now();

  // Timer rekursif
  const recStart = performance.now();
  const recResult = investmentRecursive(initial, rates);
  const recEnd = performance.now();

  res.json({
    iterative: {
      result: iterResult,
      time_ms: (iterEnd - iterStart).toFixed(4)
    },
    recursive: {
      result: recResult,
      time_ms: (recEnd - recStart).toFixed(4)
    }
  });
});

// Jalankan server
app.listen(8080, () => {
  console.log("API berjalan di http://localhost:8080");
});
