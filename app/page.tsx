'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { sendVoiceInput } from './lib/api';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState('');

  const handleSubmit = async () => {
    if (inputText) {
      const res = await sendVoiceInput(inputText, 'demo-user');
      setResponse(res.text);
      console.log('Backend response:', res);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-purple-900 flex flex-col items-center justify-center">
      <motion.h1 
        className="text-6xl font-light text-white mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        MiRA
      </motion.h1>
      
      <div className="flex flex-col items-center gap-4">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your message..."
          className="px-4 py-2 rounded-lg text-black"
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        />
        
        <motion.button
          className="px-6 py-3 bg-blue-500 text-white rounded-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
        >
          Send to MiRA
        </motion.button>
        
        {response && (
          <motion.div 
            className="mt-4 p-4 bg-white/10 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-white">{response}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
