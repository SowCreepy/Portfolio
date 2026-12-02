import "server-only";
import { Pool } from "pg";

// Connexion avec l'utilisateur PostgreSQL en lecture seule (voir .env.example)
export const db = new Pool({ connectionString: process.env.DATABASE_URL });
