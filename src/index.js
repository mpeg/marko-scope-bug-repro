import { Router } from "express";
import template from "./template.marko";

export const router = Router()
  .get("/", async (_req, res) => {
    res.send(await template.render())
  });