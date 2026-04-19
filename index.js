const express = require("express");
const app = express();

const foods = [
  { name: "samosa", price: 10, category: "snacks" },
  {
    name: "jalebi",
    price: 80,
    category: "sweets",
  },
  {
    name: "gujiya",
    price: 10,
    category: "sweets",
  },
];
app.use(express.json());

app.get("/foods", (req, res) => {
  console.log("here is the list of all items which we have");
  return res.send(foods);
});

app.get("/foods/:name", (req, res) => {
  const food = req.params.name;
  const foodName = foods.find(
    (item) => item.name.toLowerCase() === food.toLowerCase(),
  );
  if (!foodName)
    return res.status(404).send("Sorry, Currently we don't have this item");
  else return res.status(200).send(foodName);
});

app.post("/foods", (req, res) => {
  console.log(req.body);
  const foodItem = req.body;
  if (!foodItem.name)
    return res.status(404).send("sorry, name of food is missing");
  if (!foodItem.price) return res.status(404).send("food price is missing");
  if (!foodItem.category)
    return res.status(404).send("food category is missing");
  foods.push(foodItem);
  res.status(200).send("item added successfully");
});

app.delete("/foods/:name", (req, res) => {
  const item = req.params.name;
  const idx = foods.findIndex(
    (food) => food.name.toLowerCase() === item.toLowerCase(),
  );
  foods.splice(idx, 1);
  if (idx === -1) return res.status(404).send("item not found");
  else return res.status(200).send("item deleted successfully");
});
app.patch("/foods/:name", (req, res) => {
  const foodItem1 = req.params.name;
  const foodItem2 = foods.find((item) => item.name.toLowerCase() === foodItem1);
  if (!foodItem2) return res.status(404).send("item not found");
  foodItem2.price = foodItem1.price;
  return res.status(200).send("price updated successfully");
});
const port = 4000;
app.listen(port, () => {
  console.log("server is running ");
});
