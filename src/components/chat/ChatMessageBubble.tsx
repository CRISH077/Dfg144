import { motion } from 'framer-motion';
import type { ChatMessage as ChatMessageType } from '@/types';
import { cn } from '@/lib/utils';

export function ChatMessageBubble({ message }: { message: ChatMessageType }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[82%] whitespace-pre-wrap break-words px-4 py-2.5 text-[15px] leading-relaxed',
          isUser
            ? 'rounded-2xl rounded-br-md bg-white text-black'
            : 'rounded-2xl rounded-bl-md bg-kisu-surface text-white border border-kisu-border'
        )}
      >
        {message.content || (message.status === 'streaming' ? <TypingDots /> : '')}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-kisu-muted animate-pulse-dot"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}
