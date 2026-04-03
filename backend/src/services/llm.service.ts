/**
 * MOCK LLM
 * Replace with OpenAI later
 */
export const parsePrompt = async (prompt: string) => {
  const lower = prompt.toLowerCase();

  const objects: any[] = [];

  if (lower.includes("center")) {
    objects.push({
      type: "text",
      text: "SWARA",
      x: 2250,
      y: 800,
      fontSize: 320,
      color: "#ffffff",
      align: "center"
    });
  }

  if (lower.includes("sponsor")) {
    objects.push({
      type: "image",
      role: "sponsor",
      x: 4000,
      y: 4800,
      scale: 0.8
    });
  }

  return {
    canvas: {
      width: 4500,
      height: 5400,
      dpi: 300
    },
    objects
  };
};
