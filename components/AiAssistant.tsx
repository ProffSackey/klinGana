"use client";

import { FormEvent, useState } from 'react';

type Message = {
  sender: 'user' | 'assistant';
  text: string;
};

const defaultMessages: Message[] = [
  {
    sender: 'assistant',
    text: 'Hi! I’m KlinGhana AI. Ask me about healthy living, sanitation, waste reduction, or sustainable habits, and I’ll give you practical advice.',
  },
];

const knowledgeBase = [
  {
    patterns: [/\bhi\b|\bhello\b|\bhey\b|good morning|good afternoon|good evening/],
    response:
      'Hello! I’m KlinGhana AI, your guide to healthy living, sanitation, and sustainable waste practices. Ask me about safe water, hygiene, flood prevention, or how to reduce pollution in your community.',
  },
  {
    patterns: [/knust|kwame nkrumah university of science and technology/],
    response:
      'KNUST is the Kwame Nkrumah University of Science and Technology in Kumasi, Ghana. It is a major university known for science, engineering, architecture, and technology education, and it plays an important role in research and innovation in the country.',
  },
  {
    patterns: [/(where|which).*flood|flood.*where|affected.*flood|flood.*affected|where was the flood|where was the flood affected/],
    response:
      'Flooding in Ghana often impacts low-lying and poorly drained areas. Accra, Kumasi, Tema, and other coastal or riverine communities are especially vulnerable when drains are blocked and heavy rains fall. Keeping waterways clear and avoiding flood-prone areas helps reduce damage.',
  },
  {
    patterns: [/(cause|caused|why).*(flood|flooding)/],
    response:
      'Floods usually occur when heavy rains overwhelm drainage systems and waterways. In Ghana, blocked drains, unmanaged waste, rapid urban growth, and strong seasonal storms are common contributors to flooding.',
  },
  {
    patterns: [/(do you know|who is|is .* (prof|doctor|professor|mr|mrs|miss|sir)|know .* person|personal information|profile)/],
    response:
      'I’m an educational assistant focused on healthy living, sanitation, and environmental health. I don’t have personal knowledge about individuals, but I can answer questions about hygiene, waste reduction, clean water, and community health.',
  },
  {
    patterns: [/reduce|reuse|recycle|plastic|waste|trash/],
    response:
      'Reducing waste starts with smart daily choices. Use reusable bags, bottles, and containers whenever possible, avoid single-use plastics like straws and disposable cutlery, and separate recyclables from general trash. Compost food scraps, donate or repair items you no longer need, and avoid littering so drains stay clear and pollution is reduced.',
  },
  {
    patterns: [/hand wash|handwashing|hygiene|clean hands/],
    response:
      'Good hygiene is a key part of staying healthy. Wash your hands with soap and water for at least 20 seconds before meals, after using the restroom, after handling waste, and after touching shared surfaces. Also clean high-touch surfaces regularly and keep personal items dry to reduce the spread of germs.',
  },
  {
    patterns: [/water|safe water|drink water|clean water/],
    response:
      'Safe drinking water is essential for good health. If tap water is not treated, boil it or use a reliable filtration system before drinking. Store water in clean, covered containers, refresh stored water often, and avoid using water that looks cloudy or smells unusual.',
  },
  {
    patterns: [/compost|organic|food scraps/],
    response:
      'Composting organic waste turns kitchen scraps and garden trimmings into nutrient-rich soil instead of landfill mass. Add fruit and vegetable peels, coffee grounds, and leaves, and avoid meat, dairy, and oily foods to keep the pile smelling fresh. Turn the compost every few weeks so air can circulate and decomposition happens faster.',
  },
  {
    patterns: [/sanitation|toilet|latrine|cleaning/],
    response:
      'Proper sanitation means clean toilets, safe waste disposal, and tidy surroundings. Maintain toilet facilities, dispose of household waste responsibly, keep drainage channels clear, and prevent standing water. Proper sanitation reduces disease risk and protects your family and community.',
  },
  {
    patterns: [/healthy living|healthy life|well-being|mental health/],
    response:
      'Healthy living combines clean surroundings, nutritious food, regular exercise, and strong hygiene habits. A clean environment reduces stress and sickness, while balanced meals, fresh air, and daily activity support both physical and mental well-being. Small changes like drinking more water, eating more fruits and vegetables, and staying active can make a big difference.',
  },
  {
    patterns: [/flood|rain|storm|drain|water level|overflow|flooding/],
    response:
      'Flooding often happens when heavy rain overwhelms drains and waterways, especially if drains are blocked by trash or debris. In Ghana, flooding can be worsened by poor drainage infrastructure, rapid urban growth, and large seasonal storms. Keeping drains clean, using safe waste disposal, and avoiding low-lying areas during heavy rain can help reduce flood damage.',
  },
  {
    patterns: [/ghana|accra|kumasi|tamale|volta|ashanti|environment|climate change/],
    response:
      'In Ghana, environmental health is closely linked to rainfall patterns, urban development, and waste management. Good sanitation, clean water access, and responsible waste disposal are essential for preventing illness, protecting waterways, and reducing flooding. Community awareness and local action help improve conditions across cities and towns.',
  },
];

function generateAnswer(prompt: string) {
  const normalized = prompt.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.patterns.some((pattern) => pattern.test(normalized))) {
      return item.response;
    }
  }
  return (
    'I’m focused on healthy living, sanitation, environmental health, and waste reduction. I can explain causes of flooding, safe water practices, good hygiene, or how to reduce pollution and protect your community.'
  );
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>(defaultMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) return;

    const userMessage: Message = { sender: 'user', text: trimmed };
    setMessages((current) => [...current, userMessage]);
    setPrompt('');
    setIsTyping(true);

    const answer = generateAnswer(trimmed);
    window.setTimeout(() => {
      setMessages((current) => [...current, { sender: 'assistant', text: answer }]);
      setIsTyping(false);
    }, 400);
  };

  const quickPrompts = [
    'How can I reduce plastic waste?',
    'What are healthy sanitation habits?',
    'How do I compost at home?',
  ];

  return (
    <div
      className={`fixed bottom-3 sm:bottom-6 z-50 ${open ? 'inset-x-3 sm:inset-x-6 mx-auto' : 'right-3 sm:right-6'}`}
      style={{ maxWidth: open ? '420px' : undefined }}
    >
      <div
        className={`transition-all duration-300 flex flex-col ${open ? 'rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40 backdrop-blur-xl' : ''}`}
        style={{ height: open ? 'min(80vh, 480px)' : 'auto' }}
      >
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className={`sticky top-0 flex items-center justify-between gap-2 sm:gap-3 bg-green-600 px-3 py-2 sm:px-5 sm:py-3 font-semibold text-white transition hover:bg-green-500 z-10 ${open ? 'w-full rounded-t-2xl sm:rounded-t-3xl text-xs sm:text-sm' : 'rounded-full w-auto px-4 sm:px-6 py-2 sm:py-3 shadow-lg hover:shadow-xl text-xs sm:text-sm'}`}
          aria-label={open ? 'Close AI chat' : 'Open AI chat'}
        >
          <span className="font-semibold truncate">Chat KlinGhana AI</span>
          {open && (
            <svg className="flex-shrink-0 h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2l12 12M14 2L2 14" />
            </svg>
          )}
        </button>

        {open ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto space-y-3 p-4 text-slate-100">
              {messages.map((message, index) => (
                <div key={index} className={message.sender === 'assistant' ? 'rounded-2xl bg-slate-900/80 p-3 text-sm text-slate-100' : 'rounded-2xl bg-green-600/10 border border-green-500/20 p-3 text-sm text-slate-100'}>
                  <p className="font-medium text-xs uppercase tracking-[0.2em] text-slate-400 mb-1">
                    {message.sender === 'assistant' ? 'KlinGhana AI' : 'You'}
                  </p>
                  <p>{message.text}</p>
                </div>
              ))}
              {isTyping && (
                <div className="rounded-2xl bg-slate-900/80 p-3 text-sm text-slate-100">
                  <p className="font-medium text-xs uppercase tracking-[0.2em] text-slate-400 mb-1">KlinGhana AI</p>
                  <p>Typing a helpful answer...</p>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="px-4 pb-4">
              <label htmlFor="aiPrompt" className="sr-only">
                Ask a question
              </label>
              <div className="flex gap-3 items-center">
                <input
                  id="aiPrompt"
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="Ask about waste, hygiene, or health"
                  className="flex-1 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-2 text-sm text-slate-100 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                />
                <button
                  type="submit"
                  className="flex-shrink-0 rounded-2xl bg-green-600 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-green-500"
                >
                  Send
                </button>
              </div>
            </form>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Try one of these</p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPrompt(item)}
                    className="rounded-full border border-white/10 bg-slate-900/90 px-3 py-2 text-xs text-slate-300 transition hover:border-green-500 hover:text-white"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
