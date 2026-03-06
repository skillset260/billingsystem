import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { User } from "../entities/User";
import { Plan } from "../entities/Plan";
import { Subscription } from "../entities/Subscription";
import { UsageRecord } from "../entities/UsageRecord";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: true,
  logging: false,
  entities: [User, Plan, Subscription, UsageRecord],
  subscribers: [],
  migrations: [],
});