import { Router } from "express";
import { FindProductController } from "./find-product.controller";
import { FindProductService } from "../app/find-product.service";

const productRouter = Router();
const findProductService = new FindProductService();
const findProductController = new FindProductController(findProductService);

productRouter.get("/", (req, res) => res.send("Project is running!"));
productRouter.get("/scrape/:keyword",(req, res) => findProductController.handle(req, res));

export default productRouter;