const { chatCompletion } = require("../services/openai");

const index = async (req, res) => {
  return res.render("chat"); // chat.ejs or chat.pug
};

const sendMessage = async (req, res) => {
  try {
    const { userInput, model } = req.body;

    // Validate
    if (!userInput || userInput.trim() === "") {
      return res.status(400).json({ status: "error", message: "User input required" });
    }

    const response = await chatCompletion(userInput, model);

    console.log("AI Response:", response);

    return res.json({ status: "success", data: response });
  } catch (error) {
    console.error("Chat Error:", error.message);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

module.exports = {
  index,
  sendMessage
};
