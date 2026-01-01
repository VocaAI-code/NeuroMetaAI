import { useRef, useEffect } from 'react';
import { Message } from '@/types/chat';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import { MessageSquare, BarChart3, Mic, Globe } from 'lucide-react';

interface ChatAreaProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatArea({ messages, isLoading }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl md:text-4xl font-semibold mb-8 text-center">
          Ready when you are.
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl w-full">
          <FeatureCard
            icon={<MessageSquare className="h-5 w-5" />}
            title="Chat"
            description="Ask anything"
          />
          <FeatureCard
            icon={<BarChart3 className="h-5 w-5" />}
            title="Analytics"
            description="Data insights"
          />
          <FeatureCard
            icon={<Mic className="h-5 w-5" />}
            title="Voice"
            description="Speak naturally"
          />
          <FeatureCard
            icon={<Globe className="h-5 w-5" />}
            title="Multilingual"
            description="Any language"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border hover:bg-chat-hover transition-colors cursor-pointer">
      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <span className="font-medium text-sm">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
    </div>
  );
}
