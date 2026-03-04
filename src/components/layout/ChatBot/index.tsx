import Image from 'next/image';

import MessageIcon from '@/assets/icons/MessageIcon.svg';

const ChatBot = () => {
  return (
    <button
      className="fixed bottom-8 right-8 bg-transparent border-none cursor-pointer flex items-center justify-center transition-all duration-300 z-fixed hover:scale-110 active:scale-95 max-sm:bottom-6 max-sm:right-6"
      aria-label="Get help"
    >
      <Image src={MessageIcon} alt="Chat with us" width={60} height={60} />
    </button>
  );
};

export default ChatBot;
