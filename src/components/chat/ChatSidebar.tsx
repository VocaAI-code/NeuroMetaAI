import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Chat } from '@/types/chat';
import { ThemeToggle } from './ThemeToggle';
import {
  PanelLeftClose,
  PanelLeft,
  Plus,
  Search,
  MessageSquare,
  BarChart3,
  Settings,
  User,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ChatSidebarProps {
  chats: Chat[];
  activeChat: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function ChatSidebar({
  chats,
  activeChat,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  isCollapsed,
  onToggleCollapse,
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedChats = {
    today: filteredChats.filter(
      (chat) => new Date(chat.updatedAt).toDateString() === new Date().toDateString()
    ),
    yesterday: filteredChats.filter((chat) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return new Date(chat.updatedAt).toDateString() === yesterday.toDateString();
    }),
    older: filteredChats.filter((chat) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return new Date(chat.updatedAt) < yesterday;
    }),
  };

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-72'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-sidebar-border">
        {!isCollapsed && (
          <span className="font-semibold text-lg text-sidebar-foreground">Chats</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="h-9 w-9 rounded-lg hover:bg-sidebar-accent"
        >
          {isCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>

      {/* New Chat Button */}
      <div className="p-3">
        <Button
          onClick={onNewChat}
          className={cn(
            'w-full justify-start gap-2 bg-primary hover:bg-primary/90',
            isCollapsed && 'justify-center px-0'
          )}
        >
          <Plus className="h-4 w-4" />
          {!isCollapsed && <span>New Chat</span>}
        </Button>
      </div>

      {/* Search */}
      {!isCollapsed && (
        <div className="px-3 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-sidebar-accent border-sidebar-border"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      {!isCollapsed && (
        <div className="px-3 pb-3 space-y-1">
          <NavItem icon={<BarChart3 className="h-4 w-4" />} label="Analytics" />
          <NavItem icon={<Settings className="h-4 w-4" />} label="Settings" />
        </div>
      )}

      {/* Chat List */}
      <ScrollArea className="flex-1 px-3">
        {!isCollapsed ? (
          <div className="space-y-4 pb-4">
            {groupedChats.today.length > 0 && (
              <ChatGroup
                title="Today"
                chats={groupedChats.today}
                activeChat={activeChat}
                onSelectChat={onSelectChat}
                onDeleteChat={onDeleteChat}
              />
            )}
            {groupedChats.yesterday.length > 0 && (
              <ChatGroup
                title="Yesterday"
                chats={groupedChats.yesterday}
                activeChat={activeChat}
                onSelectChat={onSelectChat}
                onDeleteChat={onDeleteChat}
              />
            )}
            {groupedChats.older.length > 0 && (
              <ChatGroup
                title="Previous"
                chats={groupedChats.older}
                activeChat={activeChat}
                onSelectChat={onSelectChat}
                onDeleteChat={onDeleteChat}
              />
            )}
          </div>
        ) : (
          <div className="space-y-2 py-2">
            {filteredChats.slice(0, 5).map((chat) => (
              <Button
                key={chat.id}
                variant="ghost"
                size="icon"
                onClick={() => onSelectChat(chat.id)}
                className={cn(
                  'h-9 w-9 rounded-lg',
                  activeChat === chat.id ? 'bg-sidebar-accent' : 'hover:bg-sidebar-accent'
                )}
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border">
        <div className={cn('flex items-center gap-2', isCollapsed && 'flex-col')}>
          <ThemeToggle />
          {!isCollapsed && (
            <div className="flex items-center gap-2 flex-1">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <User className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium truncate">User</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
      {icon}
      <span>{label}</span>
    </button>
  );
}

function ChatGroup({
  title,
  chats,
  activeChat,
  onSelectChat,
  onDeleteChat,
}: {
  title: string;
  chats: Chat[];
  activeChat: string | null;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
}) {
  return (
    <div>
      <span className="text-xs font-medium text-muted-foreground px-2">{title}</span>
      <div className="mt-1 space-y-1">
        {chats.map((chat) => (
          <DropdownMenu key={chat.id}>
            <div
              className={cn(
                'group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
                activeChat === chat.id
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'hover:bg-sidebar-accent'
              )}
              onClick={() => onSelectChat(chat.id)}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span className="text-sm truncate flex-1">{chat.title}</span>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
            </div>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => onDeleteChat(chat.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete chat
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </div>
    </div>
  );
}
