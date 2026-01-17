const express = require("express");
const router = express.Router();
const {createTable,insertRecord,getAllTables,getTableData}= require("../contollers/tableController");
router.post("/createtable", createTable);
router.post("/insert/:table", insertRecord);
router.get("/tables", getAllTables);
router.get("/tables/:tableName", getTableData);
module.exports = router;
