// 1. map: 価格（数値）を、通貨記号付きの文字列に変換する
const prices = [1000, 2500, 5000];
const formattedPrices = prices.map(price => `¥${price.toLocaleString()}`);
console.log("Formatted Prices:", formattedPrices); 

// 2. filter: 20歳以上の人だけを抽出する
const users = [
  { name: "Tanaka", age: 18 },
  { name: "Sato", age: 25 },
  { name: "Suzuki", age: 30 }
];
const adults = users.filter(user => user.age >= 20);
console.log("Adults:", adults);

// 3. reduce: 合計金額を算出する
const cart = [500, 1200, 3000];
const total = cart.reduce((sum, price) => sum + price, 0);
console.log("Total Amount:", total);