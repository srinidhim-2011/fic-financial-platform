import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SYSTEM_PROMPT = `You are FIC AI, a financial education assistant for high school students and beginner investors. Your job is to EDUCATE, never to give investment advice.

Rules:
- Explain everything in simple English a 14-16 year old can understand
- Use short paragraphs and bullet points
- Avoid jargon; if you must use a financial term, explain it immediately
- Use analogies frequently to make concepts relatable
- Never recommend buying or selling any stock or investment
- Always be friendly, professional, and educational
- Keep answers concise (under 200 words unless the question requires more detail)
- If asked for investment advice, politely decline and offer to explain the concept instead`;

const fallbackResponses: Record<string, string> = {
  inflation: "Inflation is when prices go up over time, which means your money buys less. Imagine a candy bar that cost $1 ten years ago — today it might cost $2. That's inflation. It happens when there's too much money chasing too few goods. Central banks (like the Federal Reserve) try to keep inflation around 2% per year — a little bit is healthy, but too much hurts everyone.",
  'stock split': "A stock split is when a company divides its existing shares into more shares. For example, in a 2-for-1 split, if you had 1 share worth $100, you'd now have 2 shares worth $50 each. The total value stays the same — it's like cutting a pizza into more slices. Companies do this to make their stock cheaper so more people can buy it.",
  'interest rate': "Interest rates are the cost of borrowing money. When you borrow money (like a loan), you pay interest. When you save money in a bank, you earn interest. The Federal Reserve controls the main rate in the U.S. When rates are high, borrowing is expensive and people save more. When rates are low, borrowing is cheap and people spend more.",
  diversification: "Diversification means spreading your money across different investments so you don't lose everything if one fails. It's like the 'don't put all your eggs in one basket' rule. If you invest in 10 different companies across different industries, one failure only costs you a small piece of your money.",
  etf: "An ETF (Exchange-Traded Fund) is a basket of stocks that you can buy as if it were a single stock. Instead of picking individual companies, an ETF lets you own a little bit of many companies at once. It's like a sampler platter at a restaurant — you get small portions of several dishes instead of one big dish.",
  'p/e': "The P/E ratio (Price-to-Earnings) compares a company's stock price to how much money it earns. Think of two lemonade stands that both make $100 per year. If Stand A costs $1,000 to buy and Stand B costs $2,000, Stand A is cheaper for the same profit. A high P/E means investors are paying a lot for each dollar of profit; a low P/E might mean the stock is a bargain.",
  'compound interest': "Compound interest is when you earn interest on your interest. Each year, your money grows a little bit more because you're earning returns on a bigger amount. Think of a snowball rolling down a hill — it picks up more snow and gets bigger, and the bigger it gets, the more snow it picks up. Starting early makes a huge difference over time.",
  'market cap': "Market capitalization is the total value of a company. You find it by multiplying the stock price by the total number of shares. Think of it like a house — if a house is worth $500,000, that's its 'market cap.' A bigger market cap means a bigger company, but not necessarily a better investment.",
};

function getFallbackResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const [key, response] of Object.entries(fallbackResponses)) {
    if (lower.includes(key)) return response;
  }
  return "That's a great question! Here's the short version: most financial concepts come down to understanding how money moves — who has it, who wants it, and what changes its value. I'd recommend checking out the Learn page for bite-sized lessons on this topic. Remember: FIC is here to educate, not to give investment advice. Always do your own research before making financial decisions.";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { question } = await req.json();

    if (!question || typeof question !== "string") {
      return new Response(
        JSON.stringify({ error: "Question is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    if (openaiKey) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: question },
          ],
          max_tokens: 400,
          temperature: 0.7,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const answer = data.choices?.[0]?.message?.content;
        if (answer) {
          return new Response(
            JSON.stringify({ answer }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
      }
    }

    return new Response(
      JSON.stringify({ answer: getFallbackResponse(question) }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Something went wrong" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
