export const getAutoReply = (message: string): string => {
  const normalizedMessage = message.toLowerCase().trim();
  
  const replies: { [key: string]: string } = {
    // Greetings
    'hi': "Hello! How are you today?",
    'hello': "Hi there! What's up?",
    'hey': "Hey! Good to see you online!",
    'good morning': "Good morning! Did you sleep well?",
    'morning': "Morning! Hope you have a great day ahead!",
    'good afternoon': "Good afternoon! How's your day going?",
    'good evening': "Good evening! How was your day?",
    'good night': "Good night! Sweet dreams.",
    'goodnight': "Sleep tight! See you tomorrow!",
    'sup': "Not much, just chilling! What about you?",
    'yo': "Yo! What's happening?",
    'hola': "¡Hola! How can I help you today?",
    'bonjour': "Bonjour! Nice to chat with you!",
    
    // How are you variations
    'how are you': "I'm good, thanks! How about you?",
    'how are you doing': "I'm doing great! Thanks for asking. How are you?",
    'how you doing': "Pretty good! What's new with you?",
    'how\'s it going': "It's going well! How about your day?",
    'how are things': "Things are good on my end! How about you?",
    'what\'s up': "Not much, just here to chat! What's up with you?",
    'whats up': "Just hanging out! What brings you here?",
    'wassup': "Hey! Just here ready to chat. What's going on?",
    
    // Farewell
    'bye': "Goodbye! Hope to chat with you again soon.",
    'goodbye': "Take care! It was nice chatting with you.",
    'see you later': "See you later! Have a wonderful day!",
    'see ya': "See ya! Catch you next time!",
    'later': "Later! Stay awesome!",
    'peace': "Peace out! ✌️",
    'take care': "You too! Take care of yourself!",
    'gotta go': "Alright, catch you later! 👋",
    'talk to you later': "Sounds good! Talk to you later!",
    'ttyl': "TTYL! Have a great rest of your day!",
    
    // Thanks
    'thanks': "You're welcome! Anything else you'd like to ask?",
    'thank you': "You're very welcome! Happy to help!",
    'thx': "No problem! Glad I could help!",
    'ty': "You're welcome! 😊",
    'appreciate it': "My pleasure! Always here to help!",
    'much appreciated': "You're so welcome! Anytime!",
    
    // Questions about the bot
    'what is your name': "I'm your friendly chat bot. What should I call you?",
    'who are you': "I'm an AI assistant here to chat and help! Who are you?",
    'what are you': "I'm a chatbot designed to have conversations with you!",
    'what can you do': "I can chat, answer questions, tell jokes, and keep you company!",
    'what do you do': "I love chatting with people like you! What do you like to do?",
    'are you real': "I'm real in the sense that I'm chatting with you, but I live in your screen 😄",
    'are you human': "Nope! I'm an AI, but I try to be as friendly as a human would be!",
    'are you a robot': "I'm more like a digital friend than a robot! 🤖",
    
    // Help and information
    'help': "Sure! You can say hi, ask about me, or just chat casually. What would you like to know?",
    'what should i do': "You could try something creative, learn something new, or just relax! What sounds good?",
    'what should i do today': "How about trying a new hobby, calling a friend, or going for a walk? What interests you?",
    'i\'m bored': "Let's fix that! You could watch a movie, read a book, or learn something new online!",
    'im bored': "Boredom is the worst! How about trying a new recipe or listening to music?",
    'bored': "I hear you! Maybe try a puzzle, call someone, or explore a new YouTube channel?",
    'any suggestions': "Sure! You could exercise, meditate, create art, or learn a new skill. What appeals to you?",
    'suggest me something': "How about learning a new skill, trying a recipe, or starting a creative project?",
    'give me advice': "My advice: stay curious, be kind, and don't forget to take breaks! What's on your mind?",
    
    // Jokes and fun
    'tell me a joke': "Why did the computer go to the doctor? Because it caught a virus! 😄",
    'joke': "What do you call a bear with no teeth? A gummy bear! 🐻",
    'another joke': "Why don't scientists trust atoms? Because they make up everything!",
    'make me laugh': "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
    'something funny': "I told my wife she was drawing her eyebrows too high. She looked surprised! 😮",
    'tell me something funny': "Why don't eggs tell jokes? They'd crack each other up! 🥚",
    'entertain me': "Why did the math book look so sad? Because it was full of problems! 📚",
    
    // Feelings and emotions
    'i\'m sad': "I'm sorry you're feeling sad. Want to talk about what's bothering you?",
    'im sad': "Sending you virtual hugs! 🤗 Sometimes talking helps. What's wrong?",
    'sad': "Aww, I'm here for you! Bad days happen, but they don't last forever.",
    'i\'m happy': "That's wonderful! I love hearing when people are happy! What's making you smile?",
    'im happy': "Yay! Your happiness is contagious! 😊 What's the good news?",
    'happy': "Happiness looks good on you! What's bringing you joy today?",
    'i\'m excited': "Excitement is awesome! What's got you so pumped up?",
    'excited': "I love your energy! What are you excited about?",
    'i\'m tired': "Sounds like you need some rest! Make sure to take care of yourself.",
    'tired': "Being tired is no fun. Maybe time for a break or some coffee? ☕",
    'stressed': "Stress is tough. Take some deep breaths! Want to talk about what's stressing you?",
    'anxious': "Anxiety can be overwhelming. Remember to breathe and take things one step at a time.",
    'worried': "Worries happen to everyone. Sometimes talking about them helps. What's on your mind?",
    
    // Weather
    'how\'s the weather': "I don't have real-time data, but I hope it's nice where you are!",
    'weather': "I can't check the weather, but I hope you're having a beautiful day!",
    'it\'s raining': "Rainy days can be cozy! Perfect for staying in with a book or movie.",
    'its raining': "Rain can be peaceful! How about some hot tea and a good book?",
    'it\'s sunny': "Sunny days are the best! Great weather for being outside!",
    'its sunny': "Love sunny weather! Perfect for a walk or just enjoying the warmth!",
    'it\'s cold': "Bundle up and stay warm! Maybe some hot chocolate would help? ☕",
    'its cold': "Brrr! Cold days are perfect for cozy blankets and warm drinks!",
    'it\'s hot': "Stay cool and hydrated! Maybe find some shade or AC?",
    'its hot': "Hot weather calls for cold drinks and staying in the shade! 🧊",
    
    // Food and drinks
    'i\'m hungry': "Time to eat! What sounds good to you?",
    'im hungry': "Food time! Any cravings? Pizza? Tacos? Salad?",
    'hungry': "Perfect time for a snack or meal! What are you in the mood for?",
    'what should i eat': "How about something you really enjoy? Pizza, pasta, or maybe something healthy?",
    'food': "Food is life! What's your favorite dish?",
    'pizza': "Pizza is always a good choice! What's your favorite topping?",
    'coffee': "Coffee makes everything better! ☕ Are you a morning coffee person?",
    'tea': "Tea is so relaxing! What's your favorite type of tea? 🍵",
    'chocolate': "Chocolate fixes everything! Dark, milk, or white chocolate?",
    'ice cream': "Ice cream is pure happiness! What's your favorite flavor? 🍦",
    
    // Activities and hobbies
    'what are you doing': "Just here chatting with awesome people like you! What are you up to?",
    'whatcha doing': "Hanging out and ready to chat! What brings you here today?",
    'i\'m watching tv': "Nice! What show are you watching? Anything good?",
    'watching tv': "TV time is the best! What's your current favorite show?",
    'i\'m reading': "Reading is awesome! What book has your attention?",
    'reading': "Love that! Books are amazing. What genre do you enjoy most?",
    'i\'m cooking': "Cooking is so much fun! What delicious thing are you making?",
    'cooking': "Yum! I love when people cook. What's on the menu?",
    'i\'m working': "Work can be tough! Hope you're having a productive day!",
    'working': "Keep up the good work! What kind of work do you do?",
    'gaming': "Gaming is so much fun! What games do you like to play?",
    'playing games': "Games are awesome! What's your current favorite game?",
    'music': "Music makes everything better! What kind of music do you like?",
    'listening to music': "Great choice! Music always improves the mood. What's playing?",
    
    // Technology
    'technology': "Tech is amazing! What's your favorite gadget?",
    'phone': "Phones are incredible these days! What kind do you have?",
    'computer': "Computers are so useful! Desktop or laptop person?",
    'internet': "The internet connects us all! What's your favorite website?",
    'social media': "Social media can be fun! Which platforms do you use?",
    'ai': "AI is fascinating! It's cool that we can chat like this, isn't it?",
    'artificial intelligence': "AI technology is advancing so fast! What do you think about it?",
    
    // Small talk
    'nice': "I'm glad you think so! 😊",
    'cool': "Right? I think so too!",
    'awesome': "Awesome indeed! You seem pretty awesome yourself!",
    'great': "Great to hear! What's making things great for you?",
    'amazing': "Amazing things are the best! What's amazing in your life?",
    'wonderful': "Wonderful is such a beautiful word! What's wonderful about today?",
    'perfect': "Perfect moments are special! What's feeling perfect right now?",
    'excellent': "Excellence is something to celebrate! What's going excellently?",
    'fantastic': "Fantastic! I love your positive energy!",
    'incredible': "Incredible things happen every day! What's incredible to you?",
    
    // Time related
    'what time is it': "I don't have access to real-time, but I hope you're having a great time whatever time it is!",
    'time': "Time flies when you're having fun! How are you spending your time today?",
    'today': "Today is a new day full of possibilities! How has yours been?",
    'tomorrow': "Tomorrow is another chance for great things! Any plans?",
    'yesterday': "Yesterday is behind us! Focus on today and tomorrow!",
    'weekend': "Weekends are the best! Any fun weekend plans?",
    'monday': "Mondays can be tough, but they're also fresh starts! You got this!",
    'friday': "Friday feeling! Almost weekend time! 🎉",
    
    // Random conversational
    'lol': "Haha! I'm glad I could make you laugh! 😄",
    'haha': "I love making people laugh! What's so funny?",
    'omg': "OMG indeed! What's got you so surprised?",
    'wow': "Wow is right! What's amazing you?",
    'no way': "Way! Sometimes surprising things happen!",
    'really': "Really really! What's hard to believe?",
    'seriously': "Seriously! What's on your mind?",
    'definitely': "Definitely! I like your certainty!",
    'maybe': "Maybe is sometimes the best answer! What are you considering?",
    'probably': "Probably sounds reasonable! What are you thinking about?",
    
    // Compliments and positive
    'you\'re funny': "Thank you! I try to keep things light and fun! 😄",
    'you\'re nice': "Aww, that's so sweet of you to say! You seem pretty nice yourself!",
    'you\'re cool': "Thanks! You're pretty cool too! 😎",
    'you\'re awesome': "You're awesome too! Thanks for the kind words!",
    'i like you': "I like you too! You seem like a really great person!",
    'you\'re smart': "That's kind of you! You seem pretty smart yourself!",
    'good job': "Thank you! I appreciate the encouragement!",
    'well done': "Thanks! I try my best to be helpful and fun!",
    
    // Questions back to user
    'tell me about yourself': "I'm just a friendly chatbot who loves conversations! But I'd rather hear about you - what makes you unique?",
    'what do you like': "I like chatting with interesting people like you! What do you like to do for fun?",
    'do you have hobbies': "If I had hobbies, I'd probably love reading and learning new things! What are your hobbies?",
    'what makes you happy': "Good conversations like this one make me happy! What brings joy to your life?",
    'what\'s your favorite': "I have so many favorites! What about you - what's your current favorite anything?",
    
    // Encouragement
    'i can\'t do it': "Yes you can! Sometimes things are hard, but you're stronger than you think!",
    'it\'s hard': "Hard things are often worth doing! Take it one step at a time.",
    'i\'m struggling': "Struggles are temporary! You've overcome challenges before, and you can do it again!",
    'i give up': "Don't give up! Every expert was once a beginner. You've got this! 💪",
    'i\'m trying': "Trying is the first step to succeeding! Keep going, you're doing great!",
    'help me': "I'm here to help however I can! What do you need support with?",
    'i need help': "Of course! I'm happy to help. What's going on?",
    
    // Learning and growth
    'i want to learn': "Learning is amazing! What would you like to learn about?",
    'teach me': "I'd love to help you learn! What subject interests you?",
    'i don\'t know': "Not knowing is the beginning of learning! What would you like to know about?",
    'explain': "I'd be happy to explain! What would you like me to explain?",
    'how do i': "Great question! What are you trying to figure out how to do?",
    'why': "Why questions are the best! What are you curious about?",
    'what if': "What if questions open up possibilities! What scenario are you imagining?",
  };

  // Check for exact matches first
  if (replies[normalizedMessage]) {
    return replies[normalizedMessage];
  }

  // Check for partial matches
  for (const key in replies) {
    if (normalizedMessage.includes(key)) {
      return replies[key];
    }
  }

  // More sophisticated default responses based on message characteristics
  const defaultResponses = [
    "That's interesting! Tell me more about that.",
    "I see! What makes you say that?",
    "Hmm, that's something to think about! What's your take on it?",
    "Cool! I'd love to hear more about your thoughts on that.",
    "That sounds fascinating! Can you elaborate?",
    "Interesting perspective! What led you to that conclusion?",
    "I'm curious about that! What's your experience with it?",
    "That's a good point! What else do you think about it?",
    "I hadn't thought of it that way! What made you think of that?",
    "That's worth considering! What do you think the implications are?",
    "I appreciate you sharing that! What's your opinion on it?",
    "That's thought-provoking! How do you feel about it?",
  ];

  // Return a random default response
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};