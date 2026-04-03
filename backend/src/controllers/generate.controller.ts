import { Request, Response } from "express";

export const generateLayout = async (req: Request, res: Response) => {
  const { prompt } = req.body;

  // 🔹 MOCK LLM OUTPUT (replace with OpenAI later)
  const layout = {
    objects: [
      {
        text: "SWARA",
        x: 2250,
        y: 900,
        fontSize: 320,
        color: "#000000",
      },
      {
        text: "Sponsored by XYZ",
        x: 3500,
        y: 4800,
        fontSize: 120,
        color: "#000000",
      },
    ],
  };

  res.json(layout);
};
