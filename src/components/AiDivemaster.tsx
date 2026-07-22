import React, { useState } from 'react';
import { AiChatMessage } from '../types/dive';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Fish, 
  Upload, 
  Camera, 
  User, 
  HelpCircle, 
  Loader2,
  BookOpen
} from 'lucide-react';

export const AiDivemaster: React.FC = () => {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello, diver! I am **DiveMaster Gemini**, your AI Master Scuba Instructor and Marine Biologist.

How can I assist you today?
- **Scuba Physics & NDL**: Decompression limits, Nitrox EANx MOD, equalizing tips, or SAC rate calculation.
- **Marine Biology Identification**: Ask about fish species, dangerous sealife, or upload/paste a photo of marine life!
- **Dive Trip Planning**: Weather advice, gear maintenance, or site recommendations.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedQuestions: [
        'How do I equalize my ears effectively without pain?',
        'Explain Nitrogen Narcosis and how to manage it',
        'What are the advantages of diving with Nitrox EAN32?',
        'How can I lower my Surface Air Consumption (SAC) rate?'
      ]
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Marine Life Identifier Tab State
  const [identifyPrompt, setIdentifyPrompt] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [identifyResult, setIdentifyResult] = useState<string | null>(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'identifier'>('chat');

  const handleSendMessage = async (promptToSend?: string) => {
    const text = promptToSend || inputPrompt;
    if (!text.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });

      const data = await response.json();
      const aiMsg: AiChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: data.text || 'I apologize, I could not generate a response at this time.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          sender: 'ai',
          text: 'Error communicating with DiveMaster Gemini AI server. Please check connection.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageBase64(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleIdentifySpecies = async () => {
    if ((!identifyPrompt && !imageBase64) || isIdentifying) return;

    setIsIdentifying(true);
    setIdentifyResult(null);

    try {
      const response = await fetch('/api/gemini/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: identifyPrompt || 'Identify the marine species in this photo',
          imageBase64
        })
      });

      const data = await response.json();
      setIdentifyResult(data.text);
    } catch (err) {
      setIdentifyResult('Failed to analyze image/description. Please try again.');
    } finally {
      setIsIdentifying(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-slate-100">
      
      {/* Top Banner */}
      <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center space-x-2">
            <Bot className="w-6 h-6 text-cyan-400" />
            <span>AI Divemaster & Marine Biology Assistant</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Powered by Gemini AI for real-time scuba physics guidance, decompression safety, and marine species identification.
          </p>
        </div>

        {/* Subtab Toggle */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeSubTab === 'chat'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Divemaster Chat
          </button>
          <button
            onClick={() => setActiveSubTab('identifier')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              activeSubTab === 'identifier'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Species Identifier 🐠
          </button>
        </div>
      </div>

      {activeSubTab === 'chat' ? (
        /* Chat Interface */
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl shadow-xl flex flex-col h-[600px] overflow-hidden">
          
          {/* Chat Messages Log */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 text-slate-950 shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-tr-none'
                      : 'bg-slate-900 border border-cyan-900/60 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                  <div className="text-[9px] opacity-60 text-right font-mono">{msg.timestamp}</div>

                  {/* Suggested Question Chips */}
                  {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5 border-t border-slate-800/80">
                      {msg.suggestedQuestions.map((q, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(q)}
                          className="bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-800 px-2.5 py-1 rounded-lg text-[10px] text-left transition-all"
                        >
                          💡 {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center flex-shrink-0 text-cyan-300">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-cyan-400 text-xs italic">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>DiveMaster Gemini is thinking...</span>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 bg-slate-900/80 border-t border-slate-800/80 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask about equalizing ears, SAC rate, NDL limits, fish identification..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 placeholder-slate-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputPrompt.trim()}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/30 flex items-center space-x-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>

        </div>
      ) : (
        /* Marine Species Identifier Interface */
        <div className="bg-slate-950/80 backdrop-blur-xl border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Fish className="w-5 h-5 text-cyan-400" />
              <span>AI Marine Species Visual & Text Identifier</span>
            </h3>
            <p className="text-xs text-slate-400">
              Upload a scuba photo or type a description of an underwater creature to get instant identification.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Input Form */}
            <div className="space-y-4 text-xs">
              
              {/* Photo Upload Box */}
              <div>
                <label className="block text-slate-300 font-medium mb-1">Upload Photo (Optional):</label>
                <div className="border-2 border-dashed border-cyan-900 hover:border-cyan-500 rounded-xl p-6 text-center bg-slate-900/50 cursor-pointer relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {imageBase64 ? (
                    <div className="space-y-2">
                      <img src={imageBase64} alt="Preview" className="h-40 mx-auto rounded-lg object-cover" />
                      <span className="text-emerald-400 font-bold block">Photo Attached! Click to change.</span>
                    </div>
                  ) : (
                    <div className="space-y-2 text-slate-400">
                      <Camera className="w-8 h-8 mx-auto text-cyan-400" />
                      <p>Click or drag & drop a marine photo here</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Text Description Box */}
              <div>
                <label className="block text-slate-300 font-medium mb-1">Description / Sightings Notes:</label>
                <textarea
                  rows={4}
                  placeholder="e.g. Small yellow fish with black stripes hiding near sea anemones at 12m depth in the Philippines..."
                  value={identifyPrompt}
                  onChange={(e) => setIdentifyPrompt(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                onClick={handleIdentifySpecies}
                disabled={isIdentifying || (!identifyPrompt && !imageBase64)}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-cyan-500/30 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isIdentifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Sealife with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Identify Marine Species</span>
                  </>
                )}
              </button>

            </div>

            {/* Output Display */}
            <div className="bg-slate-900/90 border border-cyan-900/60 rounded-xl p-5 space-y-3 font-sans text-xs">
              <h4 className="font-bold text-cyan-300 text-sm">Gemini AI Species Identification Report:</h4>
              {identifyResult ? (
                <div className="whitespace-pre-wrap text-slate-200 leading-relaxed font-light">
                  {identifyResult}
                </div>
              ) : (
                <div className="text-slate-500 py-12 text-center italic">
                  Report will appear here after analysis.
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
