export const getAIReply = (input) => {
  const lower = input.toLowerCase();
  if (lower.includes("hi") || lower.includes("hello"))
    return "Hello! How can I assist you today?";
  if (lower.includes("note"))
    return "Sure! You can add your notes on the right side.";
  if (lower.includes("thank")) return "You're welcome 😊";
  return "Interesting! Tell me more.";
};
