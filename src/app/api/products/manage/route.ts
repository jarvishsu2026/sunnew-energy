import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { Product } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

export async function GET() {
  try {
    ensureDataDir();
    if (!fs.existsSync(PRODUCTS_FILE)) return NextResponse.json([]);
    return NextResponse.json(JSON.parse(fs.readFileSync(PRODUCTS_FILE, "utf-8")) as Product[]);
  } catch {
    return NextResponse.json([]);
  }
}