const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const explainCars = async (req, res) => {
  try {
    const {
      budget,
      familyType,
      usage,
      fuelType,
      priority,
      selectedCar,
      alternativeCars,
    } = req.body;

    const prompt = `
You are an AI car buying assistant.

User Preferences:
Budget: ₹${budget}
Family Type: ${familyType}
Usage: ${usage}
Fuel Type: ${fuelType}
Priority: ${priority}

Selected Car:
Name: ${selectedCar.name}
Brand: ${selectedCar.brand}
Price: ₹${selectedCar.price}
Fuel Type: ${selectedCar.fuelType}
Family Type: ${selectedCar.familyType}
Usage: ${selectedCar.usage}
Match Percentage: ${selectedCar.matchPercentage}%

Alternative Cars:
${alternativeCars
  .map(
    (car, index) => `
${index + 1}. ${car.name}
Brand: ${car.brand}
Price: ₹${car.price}
Fuel Type: ${car.fuelType}
Family Type: ${car.familyType}
Usage: ${car.usage}
Match Percentage: ${car.matchPercentage}%
`
  )
  .join("")}

Generate a buyer-friendly explanation in this format:

Selected Car:
Why this car matches:
Pros:
Cons:
Hidden trade-offs:
Final advice:

Alternative Cars:
1. Car Name:
Why choose this instead:

Rules:
- Keep it practical, concise, and easy to understand.
- Explain like a car-buying assistant.
- Do not suggest cars outside the given list.
`;

    const completion = await openai.chat.completions.create({
  model: "openai/gpt-4o-mini",
  messages: [
    {
      role: "user",
      content: prompt,
    },
  ],
});

    const aiExplanation = completion.choices[0].message.content;

    res.status(200).json({
      success: true,
      explanation: aiExplanation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "AI explanation failed",
      error: error.message,
    });
  }
};

module.exports = {
  explainCars,
};