import { useState, useRef, useEffect } from 'react';
import { PageHeader } from '@/components/ui';
import { Sparkles, Send, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const suggestions = [
  'Explain inflation in simple terms',
  'What is a stock split?',
  'Why did the Fed keep rates the same?',
  'What is diversification?',
];

const fallbackResponses: Record<string, string> = {
  inflation: "Inflation is when prices go up over time, which means your money buys less. Imagine a candy bar that cost $1 ten years ago — today it might cost $2. That's inflation. It happens when there's too much money chasing too few goods. Central banks (like the Federal Reserve) try to keep inflation around 2% per year — a little bit is healthy, but too much hurts everyone.",
  'stock split': "A stock split is when a company divides its existing shares into more shares. For example, in a 2-for-1 split, if you had 1 share worth $100, you'd now have 2 shares worth $50 each. The total value stays the same — it's like cutting a pizza into more slices. Companies do this to make their stock cheaper so more people can buy it.",
  'interest rate': "Interest rates are the cost of borrowing money. When you borrow money (like a loan), you pay interest. When you save money in a bank, you earn interest. The Federal Reserve controls the main rate in the U.S. When rates are high, borrowing is expensive and people save more. When rates are low, borrowing is cheap and people spend more.",
  diversification: "Diversification means spreading your money across different investments so you don't lose everything if one fails. It's like the 'don't put all your eggs in one basket' rule. If you invest in 10 different companies across different industries, one failure only costs you a small piece of your money.",
};

function getFallbackResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const [key, response] of Object.entries(fallbackResponses)) {
    if (lower.includes(key)) return response;
  }
  return "That's a great question! Here's what I can tell you: financial concepts can seem complicated, but they all come down to understanding how money moves. I'd recommend checking out the Learn page for bite-sized lessons on this topic. Remember: FIC is here to educate, not to give investment advice. Always do your own research before making financial decisions.";
}

export function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi, I'm FIC — think of me as your personal finance tutor. Ask me anything, no matter how basic it seems. I'll always explain in plain English, and I'm here to teach, not to tell you what to buy or sell.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  async function send(messageText?: string) {
    const text = messageText ?? input;
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/fic-ai`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ question: text }),
      });

      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const data = await response.json();

      const assistantMsg: Message = {
        role: 'assistant',
        content: data.answer ?? getFallbackResponse(text),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const assistantMsg: Message = {
        role: 'assistant',
        content: getFallbackResponse(text),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col p-4 sm:p-6">
      <PageHeader eyebrow="Ask FIC" title="Your Finance Tutor" subtitle="No question is too basic — ask anything, get a plain-English answer." />

      <div className="flex-1 space-y-4 overflow-y-auto pb-4" ref={scrollRef}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                msg.role === 'assistant' ? 'bg-accent-soft text-accent' : 'bg-white/5 text-text-light'
              }`}
            >
              {msg.role === 'assistant' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'assistant'
                  ? 'border border-border bg-card text-text-light'
                  : 'bg-accent text-black font-medium'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3">
              <div className="flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-text-light transition-colors hover:border-accent/30 hover:text-accent"
            >
              <Sparkles className="h-3 w-3 text-accent/60" />
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-border pt-4">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Ask FIC a finance question…"
            className="w-full rounded-xl border border-border bg-card py-3 pl-4 pr-12 text-sm text-text placeholder:text-text-muted focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
          />
          <button
            onClick={() => send()}
            disabled={loading || !input.trim()}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg bg-accent text-black transition-colors hover:bg-emerald-400 disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-text-muted/70">
          FIC teaches financial concepts — it does not give investment advice.
        </p>
      </div>
    </div>
  );
}
