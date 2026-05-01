import { askAI } from "../services/aiService.js";

const chatWithAI = async (req, res) => {

  try {

    const { message } = req.body;

    const data = await askAI(message);

    res.json(data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "AI Error",
    });
  }
};

export { chatWithAI };