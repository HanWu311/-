import { useState, useRef, useEffect } from 'react';
import { Send, Scroll, MessageSquare } from 'lucide-react';

const DIFY_API_KEY = import.meta.env.VITE_DIFY_API_KEY;
// Use local proxy path to avoid CORS issues
const DIFY_API_URL = '/api/chat-messages';

// Actual Dify API Function
const fetchDifyResponse = async (message, conversationId) => {
  try {
    const response = await fetch(DIFY_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DIFY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: {},
        query: message,
        response_mode: "blocking", // Using blocking to get the full JSON structure at once
        conversation_id: conversationId || "",
        user: "emperor-user-001", // Static user ID for demo
        files: []
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Dify API Request Failed", error);
    throw error;
  }
};

function App() {
  const [messages, setMessages] = useState([
    { role: 'emperor', content: '爱卿有何奏章？' }
  ]);
  const [memorials, setMemorials] = useState([
    { id: 1, content: '【户部】今岁秋收甚好，国库充盈。' },
    { id: 2, content: '【兵部】边疆无事，将士安居。' }
  ]);
  const [mood, setMood] = useState('calm');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState("");

  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Call Dify API
      const difyData = await fetchDifyResponse(userMessage, conversationId);

      console.log("Dify Response Raw:", difyData);

      // Update Conversation ID for context
      if (difyData.conversation_id) {
        setConversationId(difyData.conversation_id);
      }

      // Parse the 'answer' field which contains our JSON structure
      let parsedResult;
      try {
        const rawAnswer = difyData.answer || "";
        // Clean markdown code blocks if present
        const cleanAnswer = rawAnswer.replace(/```json/g, '').replace(/```/g, '').trim();

        console.log("Cleaned Answer:", cleanAnswer);

        const jsonMatch = cleanAnswer.match(/\{[\s\S]*\}/); // Find the first JSON object

        if (jsonMatch) {
             const json = JSON.parse(jsonMatch[0]);
             // Support both wrapped in "result" or direct object
             parsedResult = json.result || json;
        } else {
             // Fallback if not valid JSON - assume the whole text is chat
             parsedResult = {
                zhu_chat: cleanAnswer,
                zhu_x: null,
                instruction: "calm"
             };
        }
      } catch (parseError) {
        console.warn("Failed to parse JSON from AI response, using raw text", parseError);
        parsedResult = {
            zhu_chat: difyData.answer,
            zhu_x: null,
            instruction: "calm"
        };
      }

      if (!parsedResult) {
          console.error("Could not parse result from:", difyData);
          return;
      }

      // Update Chat - Check if zhu_chat exists
      if (parsedResult.zhu_chat) {
        setMessages(prev => [...prev, { role: 'emperor', content: parsedResult.zhu_chat }]);
      } else {
         // Fallback: If parsedResult exists but no zhu_chat, use the whole object string or default
         // This handles the case where maybe only instruction was sent? unlikely but safe.
         console.warn("No zhu_chat found in parsed result", parsedResult);
      }

      // Update Memorials (Right Feed) - Only if zhu_x is NOT null/empty
      if (parsedResult.zhu_x) {
        setMemorials(prev => [{ id: Date.now(), content: parsedResult.zhu_x }, ...prev]);
      }

      // Update Mood
      if (parsedResult.instruction) {
        setMood(parsedResult.instruction);
      }

    } catch (error) {
      console.error("Error fetching response:", error);
      setMessages(prev => [...prev, { role: 'emperor', content: `朕今日身体不适，改日再议。(System Error: ${error.message})` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Avatar Image Selection
  const getAvatarSrc = () => {
    switch (mood) {
      case 'happy': return '/happy.png';
      case 'angry': return '/angry.jpg'; // Note: angry is .jpg
      case 'sad': return '/sad.png';
      case 'calm':
      default: return '/calm.png';
    }
  };

  return (
    <div className="min-h-screen bg-[#2A0808] text-[#D4AF37] p-4 font-serif overflow-hidden flex flex-col">
      <header className="text-center py-6 border-b-4 border-[#D4AF37] mb-6 shadow-lg bg-[#1a0505]">
        <h1 className="text-3xl md:text-4xl font-bold tracking-[0.3em] text-[#D4AF37] drop-shadow-lg"
            style={{
              textShadow: '0 0 10px rgba(212,175,55,0.8), 0 0 20px rgba(212,175,55,0.6), 0 0 30px rgba(212,175,55,0.4)',
              fontFamily: 'KaiTi, SimSun, serif',
              fontWeight: '900',
              letterSpacing: '0.5em'
            }}>
          开天行道肇纪立极大圣至神仁文义武俊德成功高皇帝
        </h1>
      </header>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 h-[80vh] max-w-7xl mx-auto w-full">

        {/* Left Column: Imperial Chat */}
        <div className="md:col-span-4 flex flex-col border-2 border-[#D4AF37] bg-[#1a0505]/80 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.3)] h-[80vh]">
          <div className="p-3 bg-[#D4AF37] text-[#2A0808] font-bold flex items-center gap-2">
            <MessageSquare size={20} />
            <h2>奏对</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg border border-[#D4AF37] relative ${
                  msg.role === 'user'
                    ? 'bg-[#3d1212] text-[#D4AF37] rounded-tr-none'
                    : 'bg-[#D4AF37] text-[#2A0808] rounded-tl-none font-bold'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#D4AF37] text-[#2A0808] p-3 rounded-lg rounded-tl-none animate-pulse">
                  朕正在思考...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-[#D4AF37] bg-[#2A0808]">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="启奏陛下..."
                className="flex-1 bg-[#1a0505] border border-[#D4AF37] text-[#D4AF37] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#D4AF37] text-[#2A0808] p-2 rounded hover:bg-[#b8962e] disabled:opacity-50 font-bold flex items-center justify-center transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Middle Column: The Magic Avatar */}
        <div className="md:col-span-4 flex flex-col items-center justify-center border-4 border-double border-[#D4AF37] bg-[#1a0505] rounded-xl p-6 shadow-[0_0_30px_rgba(212,175,55,0.5)] relative h-[80vh] overflow-y-auto scrollbar-thin">
          <div className="absolute top-4 left-4 text-[#D4AF37] opacity-50">
             {/* Decorative corner */}
             ╔
          </div>
          <div className="absolute top-4 right-4 text-[#D4AF37] opacity-50">
             ╗
          </div>
          <div className="absolute bottom-4 left-4 text-[#D4AF37] opacity-50">
             ╚
          </div>
          <div className="absolute bottom-4 right-4 text-[#D4AF37] opacity-50">
             ╝
          </div>

          <div className="w-full h-full flex flex-col items-center justify-center gap-4">
             <div className="relative w-64 h-64 md:w-80 md:h-80 border-4 border-[#D4AF37] rounded-full overflow-hidden shadow-2xl bg-[#2A0808]">
               <img
                 src={getAvatarSrc()}
                 alt={`Emperor is ${mood}`}
                 className="w-full h-full object-cover transition-all duration-500 ease-in-out transform hover:scale-105"
                 onError={(e) => {
                   // Fallback if image not found
                   e.target.style.display = 'none';
                   e.target.nextSibling.style.display = 'flex';
                 }}
               />
               <div className="hidden absolute inset-0 flex items-center justify-center bg-[#2A0808] text-[#D4AF37] font-bold text-2xl">
                 {mood.toUpperCase()}
               </div>
             </div>
             <div className="mt-4 text-2xl font-bold text-[#D4AF37] tracking-[0.5em]">
               {mood === 'calm' && '圣躬安和'}
               {mood === 'happy' && '龙颜大悦'}
               {mood === 'angry' && '天威震怒'}
               {mood === 'sad' && '圣心忧虑'}
             </div>
          </div>
        </div>

        {/* Right Column: Memorials / X Feed */}
        <div className="md:col-span-4 flex flex-col border-2 border-[#D4AF37] bg-[#1a0505]/80 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.3)] h-[80vh]">
          <div className="p-3 bg-[#D4AF37] text-[#2A0808] font-bold flex items-center gap-2">
            <Scroll size={20} />
            <h2>奏章</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {memorials.map((card) => (
              <div key={card.id} className="bg-[#fffdf5] text-[#2A0808] p-4 rounded shadow-md border-l-4 border-[#D4AF37] relative">
                 <div className="absolute top-2 right-2 opacity-20 text-4xl font-serif text-red-800 border-2 border-red-800 rounded-full w-12 h-12 flex items-center justify-center transform rotate-12">
                   阅
                 </div>
                 <p className="font-serif text-lg leading-relaxed">
                   {card.content}
                 </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
