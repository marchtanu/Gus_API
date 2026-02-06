import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export type SimpleDB = {
  feelings: string[];
};

const defaultDB: SimpleDB = {
  feelings: [],
};

function ensureDB() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDB, null, 2));
  }
}

export function readDB(): SimpleDB {
  try {
    ensureDB();
    const data = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading DB:", error);
    return defaultDB;
  }
}

export function writeDB(data: SimpleDB) {
  try {
    ensureDB();
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing DB:", error);
  }
}

export function addFeeling(feeling: string) {
  const db = readDB();
  db.feelings.push(feeling);
  writeDB(db);
  return db.feelings;
}

export function getFeelings() {
  const db = readDB();
  return db.feelings;
}

export function removeFeeling(feeling: string) {
  const db = readDB();
  db.feelings = db.feelings.filter(f => f !== feeling);
  writeDB(db);
  return db.feelings;
}
