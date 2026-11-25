const extractJson = async (text) => {
  try {
    if (!text) {
      return null;
    }

    const trimmed = text.trim();
    try {
      return JSON.parse(trimmed);
    } catch {
      // Fall back to stripping markdown code fences if present
    }

    const cleaned = trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const firstBrace = cleaned.indexOf("{");
    const closeBrace = cleaned.lastIndexOf("}");
    if (firstBrace === -1 || closeBrace === -1 || closeBrace < firstBrace) {
      return null;
    }

    const jsonString = cleaned.slice(firstBrace, closeBrace + 1);
    return JSON.parse(jsonString);
  } catch (error) {
    console.log("extract json error:", error);
    return null;
  }
};

export default extractJson;
