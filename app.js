import express from "express";
import * as db from "./util/database.js";

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(express.static("public"))

app.get("/cars", (req, res) => {
  const cars = db.getCars();
  res.status(200).json(cars);
});

app.get("/cars/:id", (req, res) => {
  const car = db.getCarById(+req.params.id);
  if (!car) {
    return res.status(404).json({ message: `Car not found` });
  }
  res.status(200).json(car);
});

app.post("/cars", (req, res) => {
    const { brand, model } = req.body
    if (!brand || !model) {
        return res.status(400).json({message: 'Missing data'})
    }
    const saveResult = db.saveCar(brand, model)
    const car = db.getCarById(saveResult.lastInsertRowid)
    res.status(201).json(car)

 })

app.put("/cars/:id", (req, res) => {
    let car = db.getCarById(+req.params.id);
    if (!car) {
        return res.status(404).json({ message: `Car not found` });
    }
    const { brand, model } = req.body
    if (!brand || !model) {
        return res.status(400).json({message: 'Missing data'})
    }
    db.updateCars(car.id, brand, model)
    car = db.getCarById(car.id)
    res.status(200).json(car)
 })

app.delete("/cars/:id", (req, res) => {
    const car = db.getCarById(+req.params.id);
    if (!car) {
        return res.status(404).json({ message: `Car not found` });
    }
    db.deleteCars(+req.params.id)
    res.status(200).json({message: 'Delete succesful'})
})


app.listen(PORT, () => {
  console.log(`Server runs on port ${PORT}`);
});