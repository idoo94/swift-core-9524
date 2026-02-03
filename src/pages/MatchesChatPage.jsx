import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Avatar, AvatarFallback } from '../components/ui/avatar.jsx';
import { Input } from '../components/ui/input.jsx';
import { Button } from '../components/ui/button.jsx';
import { MessageSquare, Heart, Send, Plus, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog.jsx';

const mockMatches = [
  {
    id: 'm1',
    name: 'Alexandra',
    age: 28,
    avatar: 'https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lastMessage: 'Hey, how are you doing?',
    timestamp: '2h ago',
    unread: true,
  },
  {
    id: 'm2',
    name: 'Ben',
    age: 30,
    avatar: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lastMessage: 'Sounds good! See you then.',
    timestamp: 'Yesterday',
    unread: false,
  },
  {
    id: 'm3',
    name: 'Sophia',
    age: 27,
    avatar: 'https://images.pexels.com/photos/6833567/pexels-photo-6833567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lastMessage: 'I enjoyed our conversation.',
    timestamp: '3d ago',
    unread: false,
  },
  {
    id: 'm4',
    name: 'David',
    age: 32,
    avatar: 'https://images.pexels.com/photos/6833569/pexels-photo-6833569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lastMessage: 'Let\'s catch up soon!',
    timestamp: '1w ago',
    unread: false,
  },
];

const mockMessages = {
  m1: [
    { id: 'msg1', sender: 'Alexandra', content: 'Hey, how are you doing?', timestamp: '2h ago' },
    { id: 'msg2', sender: 'Me', content: 'I am doing great, thanks! How about you?', timestamp: '2h ago' },
    { id: 'msg3', sender: 'Alexandra', content: 'All good! Just finished work. What are you up to?', timestamp: '1h ago' },
  ],
  m2: [
    { id: 'msg4', sender: 'Me', content: 'Hey Ben, are you free this weekend?', timestamp: 'Yesterday' },
    { id: 'msg5', sender: 'Ben', content: 'Yeah, I am! What did you have in mind?', timestamp: 'Yesterday' },
    { id: 'msg6', sender: 'Me', content: 'Thought we could grab coffee if you\'re up for it.', timestamp: 'Yesterday' },
    { id: 'msg7', sender: 'Ben', content: 'Sounds good! See you then.', timestamp: 'Yesterday' },
  ],
};

const MatchesChatPage = () => {
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [isUnmatchDialogOpen, setIsUnmatchDialogOpen] = useState(false);

  const handleSendMessage = () => {
    if (messageInput.trim() === '' || !selectedMatch) return;

    const newMessage = {
      id: `msg${Date.now()}`,
      sender: 'Me', // Assuming current user is "Me"
      content: messageInput,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    };

    setMessages((prevMessages) => ({
      ...prevMessages,
      [selectedMatch.id]: [...(prevMessages[selectedMatch.id] || []), newMessage],
    }));
    setMessageInput('');
  };

  const handleUnmatch = () => {
    if (selectedMatch) {
      // In a real app, send API request to unmatch
      console.log(`Unmatching with ${selectedMatch.name}`);
      setSelectedMatch(null); // Clear selected chat
      setIsUnmatchDialogOpen(false);
      // Remove from mockMatches (for UI only)
      // This is a simplified demo, usually done via state management after API confirms
    }
  };

  const chatVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 10 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col md:flex-row flex-grow w-full max-w-7xl mx-auto p-4 md:p-8 pt-0 md:pt-8 gap-6">
      {/* Matches List */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full md:w-1/3 min-w-[300px] flex flex-col glass-card p-4 rounded-xl shadow-xl border-white/[0.15] dark:border-white/[0.05]"
      >
        <h2 className="text-3xl font-display font-bold gradient-text-purple mb-6 pb-4 border-b border-white/10 dark:border-white/5">
          Your Matches
        </h2>
        <div className="flex-grow overflow-y-auto custom-scrollbar pr-2">
          {mockMatches.length === 0 ? (
            <div className="text-muted-foreground text-center py-10">
              <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No matches yet. Keep swiping!</p>
            </div>
          ) : (
            mockMatches.map((match) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * mockMatches.indexOf(match) }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(100, 100, 100, 0.1)" }}
                onClick={() => setSelectedMatch(match)}
                className={cn(
                  "flex items-center space-x-4 p-4 rounded-lg cursor-pointer transition-all duration-200",
                  selectedMatch?.id === match.id ? "bg-purple-500/20 dark:bg-purple-500/30 text-primary-foreground shadow-inner" : "hover:bg-accent/50",
                  match.unread ? "font-semibold" : ""
                )}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12 border-2 border-purple-400">
                    {match.avatar && <img src={match.avatar} alt={match.name} className="object-cover h-full w-full" />}
                    <AvatarFallback>{match.name[0]}</AvatarFallback>
                  </Avatar>
                  {match.unread && (
                    <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-pink-500 animate-pulse-light border-2 border-background" />
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold">{match.name} <span className="text-sm text-muted-foreground ml-1 font-normal">{match.age}</span></h3>
                  <p className="text-sm text-muted-foreground truncate">{match.lastMessage}</p>
                </div>
                <span className="text-xs text-muted-foreground">{match.timestamp}</span>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence mode="wait">
        {selectedMatch ? (
          <motion.div
            key={selectedMatch.id}
            variants={chatVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col flex-grow w-full md:w-2/3 glass-card p-6 rounded-xl shadow-xl border-white/[0.15] dark:border-white/[0.05]"
          >
            <div className="flex items-center justify-between pb-6 border-b border-white/10 dark:border-white/5 mb-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-14 w-14 border-2 border-purple-400">
                  {selectedMatch.avatar && <img src={selectedMatch.avatar} alt={selectedMatch.name} className="object-cover h-full w-full" />}
                  <AvatarFallback>{selectedMatch.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{selectedMatch.name}</h3>
                  <p className="text-sm text-muted-foreground">Active now</p> {/* Simulated status */}
                </div>
              </div>
              <Button variant="destructive" size="sm" onClick={() => setIsUnmatchDialogOpen(true)} className="flex items-center gap-2">
                <Trash2 className="h-4 w-4" /> Unmatch
              </Button>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 space-y-4 mb-6">
              {messages[selectedMatch.id]?.length === 0 ? (
                <div className="text-muted-foreground text-center py-10">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Start a conversation with {selectedMatch.name}!</p>
                </div>
              ) : (
                messages[selectedMatch.id]?.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    variants={messageVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={cn(
                      "flex",
                      msg.sender === 'Me' ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[70%] p-3 rounded-lg shadow-md",
                        msg.sender === 'Me'
                          ? "bg-purple-500 text-white rounded-br-none"
                          : "bg-muted dark:bg-card text-foreground rounded-bl-none"
                      )}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <span className="text-xs opacity-70 mt-1 block text-right">{msg.timestamp}</span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="flex items-center space-x-4 border-t border-white/10 dark:border-white/5 pt-4">
              <Button variant="ghost" size="icon" className="h-12 w-12 text-muted-foreground hover:text-purple-500">
                <Plus className="h-6 w-6" />
                <span className="sr-only">Attach file</span>
              </Button>
              <Input
                type="text"
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-grow h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
              />
              <Button variant="gradient" size="icon" onClick={handleSendMessage} className="h-12 w-12">
                <Send className="h-6 w-6" />
                <span className="sr-only">Send message</span>
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="no-chat-selected"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-grow w-full md:w-2/3 items-center justify-center glass-card p-6 rounded-xl shadow-xl border-white/[0.15] dark:border-white/[0.05]"
          >
            <MessageSquare className="h-24 w-24 text-muted-foreground mb-6 opacity-40" />
            <p className="text-xl text-muted-foreground">Select a match to start chatting!</p>
            <p className="text-md text-muted-foreground mt-2">Your conversations await.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unmatch Confirmation Dialog */}
      <Dialog open={isUnmatchDialogOpen} onOpenChange={setIsUnmatchDialogOpen}>
        <DialogContent className="sm:max-w-[425px] glass-card">
          <DialogHeader>
            <DialogTitle className="gradient-text-purple">Unmatch {selectedMatch?.name}?</DialogTitle>
            <DialogDescription>
              Are you sure you want to unmatch with {selectedMatch?.name}? This action cannot be undone and you will lose your chat history.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-between mt-4">
            <Button variant="outline" onClick={() => setIsUnmatchDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleUnmatch}>
              Unmatch
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MatchesChatPage;