import React, { useState, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { Header } from './components/Header';
import { GreetingForm } from './components/GreetingForm';
import { PreviewSection } from './components/PreviewSection';
import { ActionButtons } from './components/ActionButtons';
import { AuthModal } from './components/Modals/AuthModal';
import { ScheduleModal } from './components/Modals/ScheduleModal';
import { StatsPanel } from './components/StatsPanel';
import { User, UserType, GreetingType, GreetingState, ScheduledTask } from './types';
import { generateGreetingCard, translateText } from './services/geminiService';
import { MAX_TRIAL_USERS } from './constants';

// Helper to auto-detect greeting type based on keywords in the message
const detectGreetingType = (message: string): GreetingType => {
  const text = message.toLowerCase();
  if (/birthday/.test(text)) return GreetingType.BIRTHDAY;
  if (/anniversary/.test(text)) return GreetingType.ANNIVERSARY;
  if (/congratulations|congrats|congratulation/.test(text)) return GreetingType.CONGRATULATIONS;
  return GreetingType.OTHERS;
};

const App: React.FC = () => {
  // State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<string[]>([]);
  
  // Greeting State
  const [greeting, setGreeting] = useState<GreetingState>({
    recipient: '',
    message: '',
    translatedMessage: '',
    targetLanguage: 'English',
    type: null,
    generatedImageUrl: null,
    isGenerating: false,
  });

  // Scheduling State
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([]);

  // Initialize Data from LocalStorage (with try-catch)
  useEffect(() => {
    try {
      const savedUsers = JSON.parse(localStorage.getItem('srargly_users') || '[]');
      setRegisteredUsers(savedUsers);
    } catch {
      setRegisteredUsers([]);
    }
    
    try {
      const session = localStorage.getItem('srargly_session');
      if (session) {
        setUser(JSON.parse(session));
      } else {
        // Open auth modal on load if not logged in
        setIsAuthOpen(true);
      }
    } catch {
      setIsAuthOpen(true);
    }
  }, []);

  const handleLogin = (email: string) => {
    if (!email) {
      // Guest Mode
      setUser({ id: 'guest', email: '', type: UserType.GUEST });
      setIsAuthOpen(false);
      return;
    }

    const exists = registeredUsers.includes(email);
    
    if (!exists && registeredUsers.length >= MAX_TRIAL_USERS) {
      alert("Trial limit reached.");
      return;
    }

    if (!exists) {
      const newUsers = [...registeredUsers, email];
      setRegisteredUsers(newUsers);
      localStorage.setItem('srargly_users', JSON.stringify(newUsers));
    }

    const newUser: User = { id: email, email, type: UserType.REGISTERED };
    setUser(newUser);
    localStorage.setItem('srargly_session', JSON.stringify(newUser));
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('srargly_session');
    setUser(null);
    setGreeting({
      recipient: '',
      message: '',
      translatedMessage: '',
      targetLanguage: 'English',
      type: null,
      generatedImageUrl: null,
      isGenerating: false
    });
    setIsAuthOpen(true);
  };

  const handleGenerate = async () => {
    if (!greeting.message.trim()) {
      alert("Please enter a greeting message.");
      return;
    }

    setGreeting(prev => ({ ...prev, isGenerating: true }));
    
    // Auto-detect type if not set
    const currentType = greeting.type || detectGreetingType(greeting.message);

    // Translate Text
    let translated = greeting.message;
    if (greeting.targetLanguage !== 'English') {
      translated = await translateText(greeting.message, greeting.targetLanguage);
    }

    // Generate Image
    const imageUrl = await generateGreetingCard(greeting.message, translated, currentType, greeting.targetLanguage);
    
    setGreeting(prev => ({ 
      ...prev, 
      generatedImageUrl: imageUrl, 
      translatedMessage: translated,
      isGenerating: false,
      type: currentType 
    }));
  };

  const handleSend = (method: 'whatsapp' | 'email') => {
    if (!greeting.generatedImageUrl) {
      alert("Please generate the greeting card first.");
      return;
    }

    // Use translated message if available and different from original
    const finalMessage = greeting.translatedMessage || greeting.message;

    if (method === 'whatsapp') {
      const text = encodeURIComponent(`${finalMessage} - View card: ${greeting.generatedImageUrl}`);
      // Simulating WhatsApp send via Web Intent (Frontend only)
      window.open(`https://wa.me/?text=${text}`, '_blank');
    } else if (method === 'email') {
      // Mock Email Send
      console.log(`Sending email to ${greeting.recipient}`);
      console.log(`Content: ${finalMessage}`);
      alert(`Sent email to ${greeting.recipient} successfully! Content: ${finalMessage}`);
    } else {
      alert("Unsupported send method.");
      return;
    }

    // Show schedule prompt after successful send
    setTimeout(() => {
       const shouldSchedule = window.confirm("Message Sent! Do you want to schedule this message automatically for future dates?");
       if (shouldSchedule) {
         setIsScheduleOpen(true);
       }
    }, 1000);
  };

  const handleScheduleConfirm = (config: Partial<ScheduledTask>) => {
    const newTask: ScheduledTask = {
      id: Date.now().toString(),
      recipient: greeting.recipient,
      message: greeting.translatedMessage || greeting.message, // Save the final version
      type: greeting.type || GreetingType.OTHERS,
      image: greeting.generatedImageUrl || '',
      nextRun: config.nextRun || Date.now(),
      frequency: config.frequency || 'once'
    };

    setScheduledTasks(prev => [...prev, newTask]);
    alert("Greeting scheduled successfully.");
    
    // Mock saving to DB
    console.log("Scheduled Task Saved:", newTask);
  };

  return (
    <HashRouter>
      <div className="min-h-screen pb-10">
        <Header 
          user={user} 
          onLogout={handleLogout} 
          onLoginClick={() => setIsAuthOpen(true)} 
        />

        <main className="px-4">
          <GreetingForm 
            recipient={greeting.recipient}
            setRecipient={(val) => setGreeting(prev => ({ ...prev, recipient: val }))}
            message={greeting.message}
            setMessage={(val) => setGreeting(prev => ({ ...prev, message: val }))}
            type={greeting.type}
            setType={(val) => setGreeting(prev => ({ ...prev, type: val }))}
            targetLanguage={greeting.targetLanguage}
            setTargetLanguage={(val) => setGreeting(prev => ({ ...prev, targetLanguage: val }))}
            onGenerate={handleGenerate}
            isGenerating={greeting.isGenerating}
          />

          <PreviewSection 
            imageUrl={greeting.generatedImageUrl} 
            loading={greeting.isGenerating} 
          />

          <ActionButtons 
            hasImage={!!greeting.generatedImageUrl}
            onSend={handleSend}
            onSchedule={() => setIsScheduleOpen(true)}
          />

          <StatsPanel usageCount={registeredUsers.length} />
        </main>

        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)} 
          onLogin={handleLogin}
          currentUsersCount={registeredUsers.length}
        />

        <ScheduleModal 
          isOpen={isScheduleOpen}
          onClose={() => setIsScheduleOpen(false)}
          onConfirm={handleScheduleConfirm}
        />
      </div>
    </HashRouter>
  );
};

export default App;
