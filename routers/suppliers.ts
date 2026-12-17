import express from "express";
import database from "../services/database";
import { clause, parse, rank } from "../utilities";

const router = express.Router({
  mergeParams: true,
});


router.get("/", async (req, res, next) => {
  try {
    const query = parse(req.query);
    let { where, orderBy, take, skip } = clause(query);

    if (query.search) {
      where = {
        ...where,
        OR: [
          { name: { contains: query.search } },
          { company: { contains: query.search } },
          { ice: { contains: query.search } },
        ],
      };
    }

    const allItems = await database.supplier.count();

    const suppliers = await database.supplier.findMany({
      where,
      orderBy,
      take,
      skip,
    });

    if (query.search) {
      suppliers.sort((a, b) =>
        rank(a.name, query.search!) - rank(b.name, query.search!)
      );
    }

    res.json({
      items: suppliers,
      allItems,
      totalItems: suppliers.length,
      totalPages: Math.ceil(allItems / take),
      currentPage: query.pagination?.page ?? 1,
    });

  } catch (e) {
    next(e);
  }
})


export default router;
