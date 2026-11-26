
const express = require("express");
const { requireAuth } = require("../middleware");

const router = express.Router();

// Coffee shop menu data
const menus = [
    {
        id: 1,
        name: "Espresso",
        category: "Coffee",
        price: 20000,
        stock: 15
    },
    {
        id: 2,
        name: "Cappuccino",
        category: "Coffee",
        price: 28000,
        stock: 12
    },
    {
        id: 3,
        name: "Cafe Latte",
        category: "Coffee",
        price: 30000,
        stock: 10
    },
    {
        id: 4,
        name: "Americano",
        category: "Coffee",
        price: 22000,
        stock: 20
    },
    {
        id: 5,
        name: "Chocolate Mocha",
        category: "Non-Coffee",
        price: 32000,
        stock: 8
    }
];

// GET all menus and POST a new menu
router.route("/")
    .get((req, res) => {
        res.status(200).json(menus);
    })
    .post((req, res) => {
        const { name, category, price, stock } = req.body || {};

        if (
            typeof name !== "string" || name.trim() === "" ||
            typeof category !== "string" || category.trim() === "" ||
            typeof price !== "number" || !Number.isFinite(price) || price < 0 ||
            typeof stock !== "number" || !Number.isInteger(stock) || stock < 0
        ) {
            return res.status(400).json({
                message: "Please provide a valid name, category, price, and stock."
            });
        }

        const newId = Math.max(...menus.map(menu => menu.id)) + 1;

        const newMenu = {
            id: newId,
            name: name.trim(),
            category: category.trim(),
            price: price,
            stock: stock
        };

        menus.push(newMenu);

        res.status(201).json({
            message: "Menu item created successfully!",
            data: newMenu
        });
    });

// PUT - Update a menu item
router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const menu = menus.find(item => item.id === id);

    if (!menu) {
        const error = new Error("Menu item not found");
        error.status = 404;
        throw error;
    }

    const { name, category, price, stock } = req.body || {};

    if (
        typeof name !== "string" || name.trim() === "" ||
        typeof category !== "string" || category.trim() === "" ||
        typeof price !== "number" || !Number.isFinite(price) || price < 0 ||
        typeof stock !== "number" || !Number.isInteger(stock) || stock < 0
    ) {
        return res.status(400).json({
            message: "Please provide a valid name, category, price, and stock."
        });
    }

    menu.name = name.trim();
    menu.category = category.trim();
    menu.price = price;
    menu.stock = stock;

    res.status(200).json({
        message: "Menu item updated successfully!",
        data: menu
    });
});

// DELETE - Delete a menu item (authentication required)
router.delete("/:id", requireAuth, (req, res, next) => {
    const id = Number(req.params.id);
    const index = menus.findIndex(item => item.id === id);

    if (index === -1) {
        const error = new Error("Menu item not found");
        error.status = 404;
        return next(error);
    }

    const deletedMenu = menus.splice(index, 1)[0];

    res.status(200).json({
        message: "Menu item deleted successfully!",
        data: deletedMenu
    });
});

// GET - Filter menus by category
// This route must be before GET /:id
router.get("/category{/:name}", (req, res) => {
    const category = req.params.name;

    if (!category) {
        return res.status(200).json(menus);
    }

    const filteredMenus = menus.filter(
        menu => menu.category.toLowerCase() === category.toLowerCase()
    );

    res.status(200).json(filteredMenus);
});

// GET - Get one menu item by ID
router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const menu = menus.find(item => item.id === id);

    if (!menu) {
        const error = new Error("Menu item not found");
        error.status = 404;
        throw error;
    }

    res.status(200).json(menu);
});

module.exports = router;
