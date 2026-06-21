import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, FileText, CheckCircle2, ChevronRight, Zap, Lightbulb } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { askEcoAdvisor } from '../services/aiAdvisor';
import { api } from '../services/api';

export const EcoAdvisor = () => {
  const { activities, user, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('chat');
  const [recommendations, setRecommendations] = useState([]);
  
  // Chat state
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am your **AI Eco-Advisor**. I've analyzed your Carbon DNA and logged activities.\n\nHow can I help you reduce your carbon footprint today? Click **Generate Weekly Report** below for a detailed analysis of your habits!",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Load recommendations
  const fetchRecommendations = async () => {
    if (!user) return;
    try {
      const data = await api.getRecommendations(user.id);
      setRecommendations(data);
    } catch (err) {
      console.warn("Could not load recommendations, using fallback");
      setRecommendations([
        { id: "1", title: "Adopt EV / Public Transit", description: "Switching your commute to an electric scooter or taking the Vijayawada City bus could reduce transport footprint by up to 80%.", category: "transportation", impact: "high", actioned: false },
        { id: "2", title: "Reduce AC Usage in Vijayawada heat", description: "Set AC temperature to 24°C instead of 18°C. Every degree higher saves about 6% of electricity emissions.", category: "energy", impact: "medium", actioned: false }
      ]);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [user]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatLoading, activeTab]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    if (!textToSend) setInputText('');

    const userMsgId = Date.now();
    const newMessages = [
      ...messages,
      { id: userMsgId, sender: 'user', text, timestamp: new Date() }
    ];
    setMessages(newMessages);
    setChatLoading(true);

    try {
      const botResponse = await askEcoAdvisor(text, activities, newMessages);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: botResponse,
          timestamp: new Date()
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: "Oops, I ran into an error connecting to my core brain. Let me check my connections. Try asking me again shortly!",
          timestamp: new Date()
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleActioned = async (recId) => {
    try {
      const rec = recommendations.find(r => r.id === recId);
      if (!rec) return;

      const updatedRec = { ...rec, actioned: true };
      try {
        await api.updateRecommendation(recId, updatedRec);
      } catch (err) {
        console.warn("Could not sync actioned status online");
      }

      setRecommendations(prev => prev.map(r => r.id === recId ? updatedRec : r));
      showToast("💡 Recommendation actioned! You've taken another step toward carbon-neutrality.");
    } catch (err) {
      showToast("Error updating recommendation", "error");
    }
  };

  const triggerWeeklyReport = () => {
    setActiveTab('chat');
    handleSendMessage("Analyze my footprint and give me a weekly summary report.");
  };

  const renderMessageContent = (content) => {
    let html = content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    html = html.replace(/^#### (.*?)$/gm, '<h5 class="text-xs font-black uppercase text-gray-500 mt-2 mb-1">$1</h5>');
    html = html.replace(/^### (.*?)$/gm, '<h4 class="text-sm font-black text-gray-800 dark:text-white mt-3 mb-1.5 border-b border-gray-150 dark:border-gray-800 pb-1">$1</h4>');
    html = html.replace(/^\* (.*?)$/gm, '<li class="ml-4 list-disc text-xs leading-relaxed my-1">$1</li>');
    html = html.replace(/^- (.*?)$/gm, '<li class="ml-4 list-disc text-xs leading-relaxed my-1">$1</li>');
    html = html.replace(/^\d+\. (.*?)$/gm, '<li class="ml-4 list-decimal text-xs leading-relaxed my-1">$1</li>');
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    html = html.split('\n\n').map(p => {
      if (p.includes('<li') || p.includes('<h')) return p;
      return `<p class="my-1.5 leading-relaxed">${p.replace(/\n/g, '<br />')}</p>`;
    }).join('');

    return <div className="text-xs space-y-1" dangerouslySetInnerHTML={{ __html: html }} />;
  };

  const getImpactColor = (impact) => {
    if (impact === 'high') return 'bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300';
    if (impact === 'medium') return 'bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300';
    return 'bg-blue-100 text-blue-800 dark:bg-blue-950/30 dark:text-blue-300';
  };

  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto h-[calc(100vh-100px)] flex flex-col justify-between">
      {/* Header Panel */}
      <div className="glass-card rounded-2xl p-5 border border-gray-200/60 dark:border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-forest-100 dark:bg-forest-900/50 text-forest-600 dark:text-forest-300 rounded-2xl">
            <Bot className="w-6 h-6 animate-pulse-slow" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5">
              AI Eco-Advisor <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] bg-forest-100 text-forest-700 dark:bg-forest-900/60 dark:text-forest-300 font-bold uppercase">Active</span>
            </h2>
            <p className="text-xs text-gray-400">Personalized carbon-offset analytics, supported by Google Gemini.</p>
          </div>
        </div>

        <button
          onClick={triggerWeeklyReport}
          className="flex items-center gap-1.5 px-4.5 py-2.5 bg-forest-600 text-white text-xs font-bold rounded-xl shadow hover:bg-forest-700 transition-theme w-full sm:w-auto justify-center"
        >
          <FileText className="w-4 h-4" /> Generate Weekly Report
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-850 rounded-2xl border border-gray-200/60 dark:border-gray-800 flex-shrink-0">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 text-xs font-bold rounded-xl transition-theme ${
            activeTab === 'chat'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          💬 Chat Assistant
        </button>
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`flex-1 py-3 text-xs font-bold rounded-xl transition-theme ${
            activeTab === 'recommendations'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          💡 Personalized Tips ({recommendations.filter(r => !r.actioned).length})
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow overflow-y-auto min-h-0 py-2">
        {activeTab === 'chat' ? (
          /* CHAT STREAM */
          <div className="h-full flex flex-col justify-between">
            <div className="flex-grow bg-white/40 dark:bg-gray-900/25 border border-gray-200/60 dark:border-gray-850 rounded-3xl p-5 overflow-y-auto space-y-4 mb-4 min-h-[300px]">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    <div className={`p-2 rounded-xl border flex-shrink-0 ${
                      isBot 
                        ? 'bg-forest-50 border-forest-100 text-forest-700 dark:bg-gray-800/80 dark:border-gray-700 dark:text-gray-300' 
                        : 'bg-forest-650 border-forest-700 text-white'
                    }`}>
                      {isBot ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                    </div>

                    <div className={`p-4 rounded-2xl shadow-sm text-sm border ${
                      isBot 
                        ? 'bg-white border-gray-150 text-gray-800 dark:bg-gray-800/40 dark:border-gray-750 dark:text-gray-200' 
                        : 'bg-forest-600 border-forest-650 text-white'
                    }`}>
                      {renderMessageContent(msg.text)}
                    </div>
                  </div>
                );
              })}

              {chatLoading && (
                <div className="flex items-start gap-3 mr-auto max-w-[80%]">
                  <div className="p-2 rounded-xl bg-forest-50 border border-forest-100 dark:bg-gray-800/80 dark:border-gray-700 text-forest-600 flex-shrink-0">
                    <Bot className="w-4.5 h-4.5" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-gray-150 dark:bg-gray-850 dark:border-gray-800 flex gap-1 items-center justify-center">
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce delay-150"></span>
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce delay-300"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestion pills bar */}
            <div className="flex flex-wrap gap-2 justify-center py-2 flex-shrink-0">
              {[
                { text: "How can I reduce transport emissions?", label: "🚗 Transport Tips" },
                { text: "What is the carbon impact of my diet?", label: "🥗 Diet Swaps" },
                { text: "Tips to save home energy in Andhra Pradesh", label: "⚡ AC Cooling Tips" }
              ].map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(pill.text)}
                  className="px-3 py-1.5 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-750 dark:hover:text-gray-200 rounded-full text-xs font-bold transition-theme shadow-sm animate-fade-in"
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2.5 flex-shrink-0"
            >
              <input
                type="text"
                placeholder="Ask AI Advisor about your carbon footprint..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-750 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-250 transition-theme shadow-sm"
              />
              <button
                type="submit"
                className="p-4 bg-forest-600 hover:bg-forest-700 text-white rounded-2xl shadow-md shadow-forest-600/25 transition-theme"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        ) : (
          /* RECOMMENDATIONS FEED */
          <div className="space-y-4 overflow-y-auto h-full max-h-[500px] p-1">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`glass-card rounded-2xl p-5 border transition-theme flex flex-col sm:flex-row items-center justify-between gap-4 ${
                  rec.actioned 
                    ? 'opacity-60 bg-gray-50/50 dark:bg-gray-900/10' 
                    : 'border-gray-200 dark:border-gray-800 hover:shadow-md'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getImpactColor(rec.impact)}`}>
                      {rec.impact} impact
                    </span>
                    <span className="text-[10px] text-gray-400 capitalize">{rec.category}</span>
                  </div>
                  <h4 className="text-base font-bold text-gray-800 dark:text-white flex items-center gap-1.5">
                    <Lightbulb className="w-4.5 h-4.5 text-amber-500" /> {rec.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-gray-550 dark:text-gray-400">{rec.description}</p>
                </div>

                <button
                  disabled={rec.actioned}
                  onClick={() => handleActioned(rec.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-theme whitespace-nowrap shadow-sm border ${
                    rec.actioned
                      ? 'bg-emerald-100/30 border-emerald-200/50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
                      : 'bg-forest-600 border-forest-650 hover:bg-forest-700 text-white'
                  }`}
                >
                  {rec.actioned ? (
                    <span className="flex items-center gap-1">✓ Actioned</span>
                  ) : (
                    'Mark Actioned'
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
