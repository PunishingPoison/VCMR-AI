"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Spotlight } from "@/components/ui/Spotlight";
import { Send, User, Bot, Plus, Settings, MessageSquare, Menu, X, Sparkles, Code2, Terminal } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (messages.length > 0) {
            scrollToBottom();
        }
    }, [messages]);

    const handleSend = async (text?: string) => {
        const messageToSend = text || input;
        if (!messageToSend.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: messageToSend };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await axios.post("/api/chat", {
                message: messageToSend,
            });

            const aiMessage: Message = {
                role: "assistant",
                content: response.data.choices[0].message.content,
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            let errorMsg = "Sorry, I encountered an error. Please try again.";

            if (axios.isAxiosError(error)) {
                if (error.code === "ERR_NETWORK") {
                    errorMsg = "Cannot connect to server. Please check if the backend is running.";
                } else if (error.response) {
                    errorMsg = `Server Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`;
                } else {
                    errorMsg = error.message;
                }
            }

            const errorMessage: Message = {
                role: "assistant",
                content: errorMsg,
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const suggestions = [
        { title: "Explain Quantum Computing", icon: <Sparkles className="h-5 w-5 text-purple-400" />, prompt: "Explain quantum computing in simple terms." },
        { title: "Write a React Component", icon: <Code2 className="h-5 w-5 text-blue-400" />, prompt: "Write a React component for a responsive navbar." },
        { title: "Debug Python Script", icon: <Terminal className="h-5 w-5 text-green-400" />, prompt: "Help me debug a Python script for web scraping." },
        { title: "Creative Writing", icon: <MessageSquare className="h-5 w-5 text-pink-400" />, prompt: "Write a short cyberpunk story." },
    ];

    return (
        <div className="flex h-screen bg-black text-white overflow-hidden relative selection:bg-white/20" suppressHydrationWarning>
            {/* Background Ambient Glow */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]" />
            </div>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 0, opacity: isSidebarOpen ? 1 : 0 }}
                className="hidden md:flex flex-col border-r border-white/5 bg-black/40 backdrop-blur-xl z-20 overflow-hidden"
            >
                <div className="p-4 flex flex-col h-full w-[280px]">
                    <Button variant="outline" className="mb-6 justify-start gap-2 border-white/10 hover:bg-white/5 text-gray-300 hover:text-white h-12 rounded-xl" onClick={() => setMessages([])}>
                        <Plus className="h-4 w-4" /> New Chat
                    </Button>

                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3 px-2">Recent</div>
                        {[1, 2, 3].map((i) => (
                            <button
                                key={i}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all group"
                            >
                                <MessageSquare className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                                <span className="truncate">Conversation History {i}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5">
                        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500" />
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">User Account</span>
                                <span className="text-xs text-gray-500">Pro Plan</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col relative z-10 w-full" suppressHydrationWarning>
                {/* Header */}
                <header className="flex h-16 items-center justify-between border-b border-white/5 px-6 backdrop-blur-sm bg-black/20 sticky top-0 z-10">
                    <div className="flex items-center gap-4">
                        <Button size="icon" variant="ghost" className="md:hidden text-gray-400" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                            <Menu className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-lg tracking-tight">VCMR</span>
                            <span className="rounded-full bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 text-[10px] font-medium text-blue-400 uppercase tracking-wider">Beta</span>
                        </div>
                    </div>
                    <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                        <Settings className="h-5 w-5" />
                    </Button>
                </header>

                <div className="flex-1 overflow-y-auto px-4 md:px-8 pt-0 scroll-smooth flex flex-col">
                    <div className={cn("mx-auto max-w-3xl w-full mt-auto flex flex-col gap-4", messages.length === 0 ? "pb-8 md:pb-12" : "pb-0")}>
                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center space-y-8 text-center" suppressHydrationWarning>
                                <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-white to-gray-400 flex items-center justify-center mb-4 shadow-glow">
                                    <Bot className="h-8 w-8 text-black" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">How can I help you?</h2>
                                    <p className="text-gray-400 mt-2 text-lg">Experience the power of VCMR interaction.</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mt-8" suppressHydrationWarning>
                                    {suggestions.map((s, i) => (
                                        <Spotlight key={i} className="" fill="white" suppressHydrationWarning>
                                            <button
                                                onClick={() => handleSend(s.prompt)}
                                                className="relative z-10 w-full h-full text-left p-6 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 transition-all group"
                                                suppressHydrationWarning
                                            >
                                                <div className="mb-4 bg-white/5 w-fit p-2 rounded-lg group-hover:bg-white/10 transition-colors">{s.icon}</div>
                                                <h3 className="font-semibold text-gray-200 group-hover:text-white transition-colors">{s.title}</h3>
                                            </button>
                                        </Spotlight>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <AnimatePresence initial={false}>
                                {messages.map((message, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.3 }}
                                        className={`flex gap-6 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                                    >
                                        {message.role === "assistant" && (
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 border border-white/10 shadow-sm mt-1">
                                                <Bot className="h-5 w-5 text-white" />
                                            </div>
                                        )}

                                        <div
                                            className={`relative rounded-2xl px-6 py-4 text-[15px] leading-relaxed max-w-[85%] md:max-w-[80%] shadow-lg ${message.role === "user"
                                                ? "bg-white text-black"
                                                : "bg-white/5 border border-white/5 text-gray-100 backdrop-blur-sm"
                                                }`}
                                        >
                                            {message.role === "assistant" ? (
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        code({ node, className, children, ...props }) {
                                                            const match = /language-(\w+)/.exec(className || '')
                                                            return match ? (
                                                                <div className="rounded-lg overflow-hidden my-4 border border-white/10 bg-[#0d0d0d] shadow-2xl">
                                                                    <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
                                                                        <span className="text-xs font-mono text-gray-400 lowercase">{match[1]}</span>
                                                                        <div className="flex gap-1.5">
                                                                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                                                                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                                                                        </div>
                                                                    </div>
                                                                    <code className={`${className} block p-5 overflow-x-auto font-mono text-sm`} {...props}>
                                                                        {children}
                                                                    </code>
                                                                </div>
                                                            ) : (
                                                                <code className="bg-white/10 rounded px-1.5 py-0.5 text-sm font-mono text-pink-300" {...props}>
                                                                    {children}
                                                                </code>
                                                            )
                                                        },
                                                        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                                                        ul: ({ children }) => <ul className="list-disc pl-4 mb-4 space-y-1">{children}</ul>,
                                                        ol: ({ children }) => <ol className="list-decimal pl-4 mb-4 space-y-1">{children}</ol>,
                                                    }}
                                                >
                                                    {message.content}
                                                </ReactMarkdown>
                                            ) : (
                                                message.content
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}

                        {isLoading && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex gap-4 justify-start"
                            >
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 border border-white/10 mt-1">
                                    <Bot className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex items-center gap-1.5 rounded-2xl bg-white/5 border border-white/5 px-4 py-4">
                                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
                                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
                                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" />
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-2 md:p-3 bg-black/20 backdrop-blur-lg border-t border-white/5">
                    <div className="mx-auto max-w-3xl relative">
                        <div className="relative rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden focus-within:border-white/20 transition-colors">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Send a message to VCMR..."
                                className="pr-14 bg-transparent border-none h-auto min-h-[60px] py-4 text-base focus:ring-0 shadow-none px-4 resize-none"
                                disabled={isLoading}
                                autoComplete="off"
                                suppressHydrationWarning
                            />
                            <div className="absolute right-2 bottom-2">
                                <Button
                                    size="icon"
                                    className={cn(
                                        "h-10 w-10 rounded-xl transition-all duration-200",
                                        input.trim() ? "bg-white text-black hover:bg-gray-200" : "bg-white/5 text-gray-500 hover:bg-white/10"
                                    )}
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isLoading}
                                    suppressHydrationWarning
                                >
                                    <Send className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                        <div className="text-center mt-3">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                                Powered by VCMR
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
