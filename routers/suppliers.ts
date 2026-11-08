import express from "express";
import database from "../services/database";
import { clause, parse, rank } from "../utilities";

const router = express.Router({
  mergeParams: true,
});


router.get("/", async (req, res, next) => {
  try {
    const suppliers = await database.supplier.findMany();

    if (!suppliers) {
      res.status(404).json({ message: "no record found for suppliers ... " })
    } else {
      res.status(200).json({
        suppliers: suppliers,
      })
    }


  } catch (error) {
    next(error)
  }
})


export default router;
