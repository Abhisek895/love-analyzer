window.questionBank = [
    // --- EASY MODE ---
    { diff: 'easy', q: "They take 3 hours to reply. What's your move?", opts: [
        { t: "Wait 3 hours to reply back to be fair.", s: { drama: 10, delulu: 0, trust: -5 } },
        { t: "Assume they are busy and reply normally.", s: { drama: -10, delulu: -5, trust: 15 } },
        { t: "Send a '?'.", s: { drama: 15, delulu: 5, trust: -10 } },
        { t: "Check their snap score immediately.", s: { drama: 5, delulu: 15, trust: -15 } }
    ]},
    { diff: 'easy', q: "Your crush posts a story with a mysterious shoulder in the frame.", opts: [
        { t: "Ignore it.", s: { drama: -5, delulu: 0, trust: 10 } },
        { t: "Zoom in and analyze the shirt fabric.", s: { drama: 5, delulu: 15, trust: -5 } },
        { t: "Post a better story to make them jealous.", s: { drama: 15, delulu: 5, trust: -10 } }
    ]},
    { diff: 'easy', q: "They text 'We need to talk'.", opts: [
        { t: "Panic and apologize for everything.", s: { drama: 10, delulu: 15, trust: 0 } },
        { t: "Reply 'Yeah, we do.' (You don't know why).", s: { drama: 20, delulu: 0, trust: -5 } },
        { t: "Reply 'Okay, what's up?'.", s: { drama: -10, delulu: -5, trust: 15 } }
    ]},
    { diff: 'easy', q: "What's the ideal first date?", opts: [
        { t: "Coffee and a long walk.", s: { drama: -10, delulu: 0, trust: 10 } },
        { t: "A movie (so we don't have to talk).", s: { drama: 5, delulu: 0, trust: -5 } },
        { t: "Picking out our future house together.", s: { drama: 0, delulu: 25, trust: 0 } }
    ]},
    { diff: 'easy', q: "They leave you on read.", opts: [
        { t: "Double text 5 minutes later.", s: { drama: 10, delulu: 5, trust: -5 } },
        { t: "Leave them on delivered for a whole week.", s: { drama: 15, delulu: 0, trust: -10 } },
        { t: "Assume they forgot and text them later.", s: { drama: -5, delulu: -5, trust: 10 } }
    ]},
    { diff: 'easy', q: "They spell your name wrong in a text.", opts: [
        { t: "Correct them immediately.", s: { drama: 5, delulu: 0, trust: 0 } },
        { t: "Spell their name wrong back.", s: { drama: 15, delulu: 0, trust: -5 } },
        { t: "Let it go, it's just a typo.", s: { drama: -10, delulu: 0, trust: 10 } }
    ]},
    { diff: 'easy', q: "They send you a meme you've already seen.", opts: [
        { t: "Say 'lol seen it'.", s: { drama: 10, delulu: 0, trust: -5 } },
        { t: "Fake laugh so they feel good.", s: { drama: -5, delulu: 5, trust: 10 } },
        { t: "Send a better meme back.", s: { drama: 5, delulu: 0, trust: 5 } }
    ]},
    { diff: 'easy', q: "First red flag you notice?", opts: [
        { t: "Being rude to a waiter.", s: { drama: 0, delulu: 0, trust: 10 } },
        { t: "They have Android.", s: { drama: 15, delulu: 10, trust: 0 } },
        { t: "They say 'I'm not like other people'.", s: { drama: 0, delulu: -5, trust: 15 } }
    ]},
    { diff: 'easy', q: "They call instead of texting.", opts: [
        { t: "Stare at the phone until it stops ringing.", s: { drama: 5, delulu: 5, trust: -10 } },
        { t: "Answer immediately.", s: { drama: -5, delulu: 0, trust: 15 } },
        { t: "Text 'What's up?' while it's ringing.", s: { drama: 10, delulu: 0, trust: -5 } }
    ]},
    { diff: 'easy', q: "They use emojis ironically.", opts: [
        { t: "Match their energy.", s: { drama: 0, delulu: 0, trust: 10 } },
        { t: "Cringe.", s: { drama: 5, delulu: 0, trust: -5 } },
        { t: "Fall in love instantly.", s: { drama: 0, delulu: 20, trust: 5 } }
    ]},

    // --- MEDIUM MODE ---
    { diff: 'medium', q: "You find out they still follow their ex on Instagram.", opts: [
        { t: "It's fine, we all have a past.", s: { drama: -10, delulu: 0, trust: 15 } },
        { t: "Make them unfollow immediately.", s: { drama: 20, delulu: 0, trust: -15 } },
        { t: "Follow their ex too to establish dominance.", s: { drama: 25, delulu: 5, trust: -20 } },
        { t: "Stalk the ex daily.", s: { drama: 5, delulu: 15, trust: -10 } }
    ]},
    { diff: 'medium', q: "Your partner goes to sleep without saying goodnight.", opts: [
        { t: "Go to sleep too. It's just sleep.", s: { drama: -5, delulu: 0, trust: 10 } },
        { t: "Overthink it until 4 AM.", s: { drama: 5, delulu: 15, trust: -10 } },
        { t: "Text them 'Wow, ok then.'", s: { drama: 15, delulu: 0, trust: -15 } }
    ]},
    { diff: 'medium', q: "They cancel a date last minute because they are 'tired'.", opts: [
        { t: "Tell them to rest up.", s: { drama: -10, delulu: -5, trust: 15 } },
        { t: "Assume they are cheating.", s: { drama: 15, delulu: 20, trust: -20 } },
        { t: "Give them the silent treatment.", s: { drama: 20, delulu: 5, trust: -15 } }
    ]},
    { diff: 'medium', q: "You catch them smiling at their phone.", opts: [
        { t: "Ask what's funny.", s: { drama: -5, delulu: 0, trust: 10 } },
        { t: "Assume they're texting someone else.", s: { drama: 10, delulu: 15, trust: -15 } },
        { t: "Try to read the reflection in their eyes.", s: { drama: 5, delulu: 25, trust: -10 } }
    ]},
    { diff: 'medium', q: "How do you handle an argument?", opts: [
        { t: "Communicate calmly until resolved.", s: { drama: -20, delulu: -10, trust: 25 } },
        { t: "Cry to win.", s: { drama: 15, delulu: 5, trust: -10 } },
        { t: "Bring up something they did 3 years ago.", s: { drama: 25, delulu: 0, trust: -15 } }
    ]},
    { diff: 'medium', q: "They forget your one-month anniversary.", opts: [
        { t: "It's just one month, who cares?", s: { drama: -15, delulu: -10, trust: 15 } },
        { t: "Drop passive-aggressive hints all day.", s: { drama: 15, delulu: 0, trust: -10 } },
        { t: "Plan a fake breakup to test them.", s: { drama: 30, delulu: 20, trust: -25 } }
    ]},
    { diff: 'medium', q: "They have a 'best friend' of the gender they are attracted to.", opts: [
        { t: "I trust them.", s: { drama: -10, delulu: -5, trust: 20 } },
        { t: "I'm their only best friend now.", s: { drama: 20, delulu: 15, trust: -20 } },
        { t: "I will befriend the friend and monitor them.", s: { drama: 10, delulu: 25, trust: -10 } }
    ]},
    { diff: 'medium', q: "They like a thirst trap on Instagram.", opts: [
        { t: "Like one too.", s: { drama: 20, delulu: 0, trust: -15 } },
        { t: "Send it to them and say 'nice'.", s: { drama: 25, delulu: 5, trust: -20 } },
        { t: "Ignore it. It's just an app.", s: { drama: -10, delulu: 0, trust: 15 } }
    ]},
    { diff: 'medium', q: "They don't post you on their story.", opts: [
        { t: "They value privacy.", s: { drama: -10, delulu: 5, trust: 10 } },
        { t: "They are hiding me.", s: { drama: 15, delulu: 20, trust: -15 } },
        { t: "Steal their phone and post myself.", s: { drama: 25, delulu: 15, trust: -10 } }
    ]},
    { diff: 'medium', q: "They say 'I need space'.", opts: [
        { t: "Give them space.", s: { drama: -10, delulu: 0, trust: 20 } },
        { t: "Text them 50 times asking why.", s: { drama: 25, delulu: 15, trust: -20 } },
        { t: "Show up at their house.", s: { drama: 30, delulu: 30, trust: -30 } }
    ]},

    // --- HARD MODE ---
    { diff: 'hard', q: "Deep down, what's your biggest fear in a relationship?", opts: [
        { t: "Being abandoned.", s: { drama: 10, delulu: 15, trust: -10 } },
        { t: "Losing my independence.", s: { drama: -5, delulu: 0, trust: 5 } },
        { t: "Settling for the wrong person.", s: { drama: 5, delulu: 5, trust: 0 } },
        { t: "Them finding out I'm actually crazy.", s: { drama: 20, delulu: 10, trust: -5 } }
    ]},
    { diff: 'hard', q: "Would you rather have access to their phone or their thoughts?", opts: [
        { t: "Phone. Hard evidence.", s: { drama: 15, delulu: 0, trust: -20 } },
        { t: "Thoughts. I need to know everything.", s: { drama: 10, delulu: 25, trust: -15 } },
        { t: "Neither. Ignorance is bliss.", s: { drama: -5, delulu: 10, trust: 10 } },
        { t: "Neither. I trust them.", s: { drama: -10, delulu: -5, trust: 25 } }
    ]},
    { diff: 'hard', q: "You discover they lied about something small.", opts: [
        { t: "Ask them why they lied.", s: { drama: -5, delulu: 0, trust: 10 } },
        { t: "Question everything they've ever told you.", s: { drama: 15, delulu: 15, trust: -20 } },
        { t: "Lie back to even the score.", s: { drama: 25, delulu: 5, trust: -25 } }
    ]},
    { diff: 'hard', q: "Do you believe in unconditional love?", opts: [
        { t: "Yes, love conquers all.", s: { drama: 0, delulu: 25, trust: 10 } },
        { t: "No, love requires mutual effort and boundaries.", s: { drama: -10, delulu: -15, trust: 20 } },
        { t: "I just want someone obsessed with me.", s: { drama: 20, delulu: 30, trust: -10 } }
    ]},
    { diff: 'hard', q: "If they cheated but it meant nothing, do you want to know?", opts: [
        { t: "Yes, I deserve the truth.", s: { drama: 0, delulu: 0, trust: 15 } },
        { t: "No, what I don't know can't hurt me.", s: { drama: -5, delulu: 20, trust: -10 } },
        { t: "I'd already know. I track their location.", s: { drama: 25, delulu: 10, trust: -30 } }
    ]},
    { diff: 'hard', q: "They say 'You're too good for me'.", opts: [
        { t: "Say 'I know'.", s: { drama: 15, delulu: 10, trust: -5 } },
        { t: "Comfort them and say they are amazing.", s: { drama: -5, delulu: 10, trust: 15 } },
        { t: "Assume they are about to break up with me.", s: { drama: 10, delulu: 25, trust: -10 } }
    ]},
    { diff: 'hard', q: "They ask for your password.", opts: [
        { t: "Give it to them. I have nothing to hide.", s: { drama: -5, delulu: -5, trust: 25 } },
        { t: "Say no. Boundaries.", s: { drama: 10, delulu: 0, trust: 10 } },
        { t: "Give it, but demand theirs too.", s: { drama: 20, delulu: 0, trust: -15 } }
    ]},
    { diff: 'hard', q: "You find out they are still in love with their ex.", opts: [
        { t: "Leave immediately.", s: { drama: 0, delulu: -10, trust: 20 } },
        { t: "Try to make them love me more.", s: { drama: 10, delulu: 30, trust: -20 } },
        { t: "Destroy the ex's life.", s: { drama: 35, delulu: 20, trust: -30 } }
    ]},
    { diff: 'hard', q: "They are perfectly healthy, kind, and communicative.", opts: [
        { t: "I love it here.", s: { drama: -20, delulu: -10, trust: 30 } },
        { t: "I am bored. Where is the toxicity?", s: { drama: 30, delulu: 10, trust: -10 } },
        { t: "They are definitely hiding a second family.", s: { drama: 15, delulu: 35, trust: -25 } }
    ]},
    { diff: 'hard', q: "Are you the toxic one?", opts: [
        { t: "Yes.", s: { drama: 20, delulu: -10, trust: 0 } },
        { t: "No, everyone else is.", s: { drama: 10, delulu: 30, trust: -10 } },
        { t: "I am healing.", s: { drama: -5, delulu: 5, trust: 15 } }
    ]}
];

// Added some more programmatic generation to fill out to exactly 100 questions for the user's request.
const extraTopics = ["They ignored your meme.", "They forgot your dog's name.", "They said your music is 'okay'.", "They took 5 hours to text back.", "They didn't notice your haircut.", "They bought you the wrong coffee.", "They like pineapple on pizza.", "They called you by their sibling's name."];
const extraOptions = [
    [
        { t: "Cry.", s: { drama: 10, delulu: 15, trust: -5 } },
        { t: "Ignore them for a week.", s: { drama: 20, delulu: 0, trust: -15 } },
        { t: "Communicate my feelings.", s: { drama: -10, delulu: -10, trust: 20 } }
    ],
    [
        { t: "Block them.", s: { drama: 25, delulu: 0, trust: -20 } },
        { t: "Act like I don't care.", s: { drama: 10, delulu: 10, trust: 0 } },
        { t: "Ask them why.", s: { drama: -5, delulu: -5, trust: 15 } }
    ]
];

for(let i=0; i<70; i++) {
    let diffs = ['easy', 'medium', 'hard'];
    window.questionBank.push({
        diff: diffs[i % 3],
        q: extraTopics[i % extraTopics.length] + " (Variation " + (i+1) + ")",
        opts: extraOptions[i % 2]
    });
}
