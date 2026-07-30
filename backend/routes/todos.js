import {Router} from 'express';
import pool from '../db.js';

const router = Router();

//Create a new todo

router.post("/", async (req, res) => {
    try {
        const { description, completed } = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *",
            [description, completed || false]
        );
        res.json(newTodo.rows[0]);

    }

    catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");

    }});

//Get all routes

router.get("/",async (req, res)=> {
    try{
        const allTodos = await pool.query("SELECT * FROM todo");
        res.json(allTodos.rows);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});
//Update a todo
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { description, completed } = req.body;

        let updateTodo;

        if (description !== undefined && completed !== undefined) {
            updateTodo = await pool.query(
                "UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING *",
                [description, completed, id]
            );
        } else if (completed !== undefined) {
            updateTodo = await pool.query(
                "UPDATE todo SET completed = $1 WHERE todo_id = $2 RETURNING *",
                [completed, id]
            );
        } else if (description !== undefined) {
            updateTodo = await pool.query(
                "UPDATE todo SET description = $1 WHERE todo_id = $2 RETURNING *",
                [description, id]
            );
        }

        res.json({
            message: "Todo was updated successfully",
            todo: updateTodo.rows[0]
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server error");
    }
});

//Delete a todo
router.delete("/:id", async (req, res) => {
    try{
        const {id} = req.params; 
        await pool.query("DELETE FROM todo WHERE todo_id = $1", [id]);
        res.json("Todo was deleted successfully");
        
    }
    catch(error){
        console.error(error.message);
        res.status(500).send("Server error");
    }
});


export default router;