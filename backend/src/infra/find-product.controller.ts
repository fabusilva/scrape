import { Request, Response } from "express";
import { FindProductService } from "../app/find-product.service";
import { BaseError } from "../core/error";

export class FindProductController {
  constructor(private findProductService: FindProductService) {}

  async handle(req: Request, res: Response): Promise<Response> {
    try {
      const { keyword } = req.params;
      if (!keyword) {
        return res.status(400).json({ error: "Keyword deve ser fornecida." });
      }
      const products = await this.findProductService.execute(keyword);

      return res.status(200).json(products);
    } catch (error) {
      if (error instanceof BaseError) {
        return res.status(error.statusCode).json({ error: error.message });
      }
      console.error("Error in FindProductController:", error);
      return res.status(500).json({ error: "Falha interna no servidor" });
    }
  }
}
