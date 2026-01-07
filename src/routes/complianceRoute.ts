import { Router, Request, Response } from "express";
import { checkCompliance } from "../services/compliance";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { policy_url, target_url } = req.body;

    if (!policy_url || !target_url) {
      return res.status(400).json({
        error: "policy_url and target_url are required"
      });
    }

    const result = await checkCompliance(policy_url, target_url);
    res.json(result);

  } catch (error) {
    console.error("Compliance Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
