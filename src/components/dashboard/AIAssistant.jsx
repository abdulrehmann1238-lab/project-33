"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles, HelpCircle } from "lucide-react";
import { aiAssistantPromptResponse } from "../../shared/demoData";

export default function AIAssistant() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      content: `### Welcome to the PreEarning Investment Advisor Console

I am your multi-agent financial quantitative analyst. You can query me on any stock in our directory (**AAPL**, **NVDA**, **MSFT**, **TSLA**, **AMZN**, **GOOGL**, **META**) or ask general options strategies and capex spending forecasts.

Try clicking a suggested query below to see a live analyst run:`,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (textToSend) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg = { sender: "USER", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setIsTyping(true);

    // Fetch analytical response
    const rawResponse = aiAssistantPromptResponse(textToSend);
    // Simulate premium word-by-word streaming
    setTimeout(() => {
      setIsTyping(false);
      const newAiMsg = { sender: "AI", content: "", isStreaming: true };
      setMessages((prev) => [...prev, newAiMsg]);

      const words = rawResponse.split(" ");
      let currentWordIndex = 0;
      let streamedContent = "";

      const interval = setInterval(() => {
        if (currentWordIndex < words.length) {
          streamedContent +=
            (currentWordIndex === 0 ? "" : " ") + words[currentWordIndex];
          setMessages((prev) => {
            const list = [...prev];
            const last = list[list.length - 1];
            if (last && last.sender === "AI") {
              last.content = streamedContent;
            }
            return list;
          });
          currentWordIndex++;
        } else {
          clearInterval(interval);
          setMessages((prev) => {
            const list = [...prev];
            const last = list[list.length - 1];
            if (last && last.sender === "AI") {
              last.isStreaming = false;
            }
            return list;
          });
        }
      }, 15); // Fast, silky stream
    }, 800); // Quick thinking pause
  };

  // Predefined prompts
  const suggestedPrompts = [
    "Should I buy AAPL before earnings?",
    "What is the outlook for NVDA Blackwell chips?",
    "Analyze Tesla TSLA margins compression risks",
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] font-sans relative">
      {/* Header */}
      <div className="shrink-0 mb-4">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          AI Securities Assistant
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Chat-based quantitative terminal powered by large financial
          multi-agent models.
        </p>
      </div>

      {/* Messages Panel */}
      <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-card overflow-hidden flex flex-col justify-between mb-4">
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
          {messages.map((msg, index) => {
            const isUser = msg.sender === "USER";
            return (
              <div
                key={index}
                className={`flex gap-4 max-w-3xl ${isUser ? "ml-auto flex-row-reverse text-right" : "mr-auto text-left"}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs ${
                    isUser
                      ? "bg-slate-200 text-slate-700"
                      : "bg-slate-900 text-slate-100"
                  }`}
                >
                  {isUser ? (
                    "JD"
                  ) : (
                    <Sparkles className="w-4 h-4 text-gold-500" />
                  )}
                </div>

                {/* Message Box */}
                <div
                  className={`flex flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`text-[10px] text-slate-400 font-semibold tracking-wider`}
                  >
                    {isUser ? "JOHN DOE (TRADER)" : "PREEARNING SEC_BOT"}
                  </div>

                  <div
                    className={`p-4.5 rounded-xl border text-xs leading-relaxed shadow-sm ${
                      isUser
                        ? "bg-slate-900 text-slate-100 border-slate-950 rounded-tr-none"
                        : "bg-slate-50 text-slate-750 border-slate-100 rounded-tl-none font-medium"
                    }`}
                  >
                    {/* Render markdown style roughly */}
                    <div className="whitespace-pre-wrap flex flex-col gap-3 font-sans">
                      {msg.content.split("\n").map((line, idx) => {
                        if (line.startsWith("### ")) {
                          return (
                            <h3
                              key={idx}
                              className="text-sm font-black text-slate-900 mt-3 border-b border-slate-200/50 pb-1.5"
                            >
                              {line.replace("### ", "")}
                            </h3>
                          );
                        }
                        if (line.startsWith("#### ")) {
                          return (
                            <h4
                              key={idx}
                              className="text-xs font-bold text-slate-800 mt-2 uppercase tracking-wide"
                            >
                              {line.replace("#### ", "")}
                            </h4>
                          );
                        }
                        if (
                          line.startsWith("**") ||
                          line.startsWith("1. ") ||
                          line.startsWith("2. ") ||
                          line.startsWith("3. ")
                        ) {
                          return (
                            <div
                              key={idx}
                              className="font-semibold text-slate-900 mt-1"
                            >
                              {line}
                            </div>
                          );
                        }
                        if (line.startsWith("> [!")) {
                          return (
                            <div
                              key={idx}
                              className="p-3 border-l-4 border-gold-500 bg-gold-400/5 rounded text-[11px] leading-relaxed text-slate-700 font-medium italic mt-2.5"
                            >
                              {line.includes("WARNING")
                                ? "⚠️ WARNING: "
                                : line.includes("IMPORTANT")
                                  ? "📣 IMPORTANT: "
                                  : "💡 ADVISORY: "}
                              {line.split("**")[2] ||
                                line.split("Advisory**")[1] ||
                                line}
                            </div>
                          );
                        }
                        return (
                          <div
                            key={idx}
                            className={
                              isUser ? "text-slate-100" : "text-slate-600"
                            }
                          >
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Thinking overlay */}
          {isTyping && (
            <div className="flex gap-4 mr-auto text-left items-center">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-gold-500 animate-spin" />
              </div>
              <div className="text-[10px] text-slate-400 font-bold font-mono tracking-widest animate-pulse">
                [COMPILING SEMANTIC KERNEL NODES...]
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-3">
          {/* Quick options tape */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSubmit(prompt)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-semibold text-slate-600 hover:text-slate-900 hover:border-slate-350 shadow-sm flex items-center gap-1.5 transition-all text-left"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Textarea submit form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(query);
            }}
            className="flex gap-3 items-center relative"
          >
            <input
              type="text"
              placeholder="Ask anything (e.g. 'Should I buy NVDA before the Blackwell shipping reports?')..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-4 py-3.5 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-350 focus:ring-1 focus:ring-slate-350 shadow-sm transition-all pr-12 font-medium"
            />

            <button
              type="submit"
              className="absolute right-2 p-2 bg-slate-900 hover:bg-slate-800 text-slate-100 rounded-lg shadow-sm transition-colors"
            >
              <Send className="w-4 h-4 text-gold-500" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
