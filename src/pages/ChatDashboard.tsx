import { useState } from 'react';
import { ChatSidebar } from '@/components/chat/ChatSidebar';
import { ChatArea } from '@/components/chat/ChatArea';
import { ChatInput } from '@/components/chat/ChatInput';
import { useChat } from '@/hooks/usechat';
import { ThemeToggle } from '@/components/chat/ThemeToggle';
import { PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ChatDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const {
    chats,
    activeChat,
    currentChat,
    isLoading,
    setActiveChat,
    createNewChat,
    sendMessage,
    deleteChat,
  } = useChat();

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Sidebar */}
      <ChatSidebar
        chats={chats}
        activeChat={activeChat}
        onSelectChat={setActiveChat}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            {sidebarCollapsed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarCollapsed(false)}
                className="h-9 w-9 rounded-lg hover:bg-chat-hover md:hidden"
              >
                <PanelLeft className="h-4 w-4" />
              </Button>
            )}
            <h1 className="font-semibold text-lg truncate">
              {currentChat?.title || 'New Chat'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        {/* Messages */}
        <ChatArea
          messages={currentChat?.messages || []}
          isLoading={isLoading}
        />

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="max-w-3xl mx-auto">
            <ChatInput onSend={sendMessage} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}
