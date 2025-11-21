import { Router } from "express";
import template from "./template.marko";

export const router = Router()
  .get("/", (_req, res) => {
    res.send(template.render().toString())
  });