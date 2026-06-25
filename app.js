import { animate, spring, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

// State
let state = {
    apiKey: localStorage.getItem('openai_api_key') || '',
    difficulty: '',
    currentQuestionIndex: 0,
    totalQuestions: 5,
    history: [], // Stores { question, answer }
    sessionStarted: false
};

// DOM Elements
const views = {
    landing: document.getElementById('view-landing'),
    apikey: document.getElementById('view-apikey'),
    question: document.getElementById('view-question'),
    generating: document.getElementById('view-generating'),
    result: document.getElementById('view-result')
};

// Make functions globally available for inline onclick handlers
window.startTest = startTest;
window.saveApiKey = saveApiKey;
window.submitAnswer = submitAnswer;
window.shareResult = shareResult;

// Initial Animation
document.addEventListener("DOMContentLoaded", () => {
    animate(
        "#view-landing > *", 
        { opacity: [0, 1], y: [20, 0] }, 
        { delay: stagger(0.1), duration: 0.8, easing: "ease-out" }
    );
});

// View Navigation
function switchView(viewName) {
    // Hide all
    Object.values(views).forEach(el => el.classList.add('hidden'));
    
    // Show target
    const target = views[viewName];
    target.classList.remove('hidden');
    target.style.display = 'flex'; // Ensure flex layout is maintained
    
    // Animate target
    animate(
        target,
        { opacity: [0, 1], scale: [0.95, 1] },
        { duration: 0.5, easing: spring() }
    );
}

// Start Test Flow
function startTest(difficulty) {
    state.difficulty = difficulty;
    
    if (!state.apiKey) {
        switchView('apikey');
    } else {
        startQuestionSequence();
    }
}

function saveApiKey() {
    const key = document.getElementById('api-key-input').value.trim();
    if (key.startsWith('sk-')) {
        localStorage.setItem('openai_api_key', key);
        state.apiKey = key;
        startQuestionSequence();
    } else {
        alert("Please enter a valid OpenAI API key starting with 'sk-'");
    }
}

// AI Interaction
async function callOpenAI(messages) {
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4o', // or gpt-4o-mini for speed/cost
                messages: messages,
                temperature: 0.8,
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI Error: ${response.statusText}`);
        }

        const data = await response.json();
        return JSON.parse(data.choices[0].message.content);
    } catch (error) {
        console.error(error);
        alert("Error connecting to AI. Please check your API key and try again.");
        location.reload();
    }
}

function startQuestionSequence() {
    switchView('question');
    document.getElementById('difficulty-badge').innerText = state.difficulty;
    document.getElementById('q-total').innerText = state.totalQuestions;
    state.currentQuestionIndex = 0;
    state.history = [];
    
    fetchNextQuestion();
}

async function fetchNextQuestion() {
    // UI Loading state
    document.getElementById('question-loading').classList.remove('hidden');
    document.getElementById('question-content').classList.add('hidden');
    document.getElementById('answer-input').value = '';
    
    const isLastQuestion = state.currentQuestionIndex === state.totalQuestions - 1;

    // Build context
    let historyContext = state.history.map((h, i) => `Q${i+1}: ${h.question}\nA${i+1}: ${h.answer}`).join("\n\n");
    
    let prompt = `You are the "AI Love Analyzer", a witty, slightly roasting, and highly perceptive AI. 
The user is taking a relationship personality test on "${state.difficulty}" mode.
Currently on question ${state.currentQuestionIndex + 1} out of ${state.totalQuestions}.

History of previous answers:
${historyContext || "None yet."}

Your task:
1. Generate the NEXT question to ask the user. Make it engaging, slightly probing, and relevant to their previous answers if possible.
2. If the user contradicted themselves or said something revealing in the previous answer, provide a short 'ai_observation' (max 15 words) to roast/expose them. If not, leave it empty.

Output JSON format strictly:
{
  "question": "The question text here",
  "ai_observation": "Oh, so now we are changing our story? Interesting."
}`;

    const data = await callOpenAI([
        { role: 'system', content: prompt }
    ]);

    // Update UI
    state.currentQuestionIndex++;
    document.getElementById('q-current').innerText = state.currentQuestionIndex;
    
    // Progress bar
    const progress = (state.currentQuestionIndex / state.totalQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Show Question
    document.getElementById('question-text').innerText = data.question;
    
    const toast = document.getElementById('ai-memory-toast');
    if (data.ai_observation) {
        toast.innerText = `👀 AI Note: ${data.ai_observation}`;
        toast.classList.remove('hidden');
    } else {
        toast.classList.add('hidden');
    }

    document.getElementById('question-loading').classList.add('hidden');
    document.getElementById('question-content').classList.remove('hidden');
    document.getElementById('question-content').classList.add('flex');

    animate(
        "#question-content > *",
        { opacity: [0, 1], y: [10, 0] },
        { delay: stagger(0.1), duration: 0.5 }
    );
}

function submitAnswer() {
    const answer = document.getElementById('answer-input').value.trim();
    if (!answer) {
        animate("#answer-input", { x: [-10, 10, -10, 10, 0] }, { duration: 0.4 });
        return;
    }

    const currentQuestion = document.getElementById('question-text').innerText;
    state.history.push({ question: currentQuestion, answer: answer });

    if (state.currentQuestionIndex < state.totalQuestions) {
        fetchNextQuestion();
    } else {
        generateFinalResult();
    }
}

async function generateFinalResult() {
    switchView('generating');

    let historyContext = state.history.map((h, i) => `Q${i+1}: ${h.question}\nA${i+1}: ${h.answer}`).join("\n\n");

    let prompt = `You are the "AI Love Analyzer". The user has completed their test.
Based on their answers, generate a viral, funny, and highly personalized "Result Card".

User Answers:
${historyContext}

Generate a JSON object with the following structure:
{
  "emoji": "💀", // A single emoji representing the vibe
  "title": "Certified Overthinker", // A funny, punchy title
  "scores": [
    { "label": "Trust Score", "value": 62 }, // Value between 0-100
    { "label": "Drama Potential", "value": 84 },
    { "label": "Delulu Level", "value": 92 }
  ],
  "verdict": "You don't need answers. You need screenshots." // A funny 1-2 sentence final roast/verdict
}`;

    const data = await callOpenAI([
        { role: 'system', content: prompt }
    ]);

    renderResult(data);
}

function renderResult(data) {
    document.getElementById('result-emoji').innerText = data.emoji;
    document.getElementById('result-title').innerText = data.title;
    document.getElementById('result-verdict').innerText = `"${data.verdict}"`;

    const scoresContainer = document.getElementById('result-scores');
    scoresContainer.innerHTML = '';

    data.scores.forEach(score => {
        const div = document.createElement('div');
        div.className = 'flex flex-col gap-1';
        div.innerHTML = `
            <div class="flex justify-between text-sm font-semibold">
                <span class="text-gray-300">${score.label}</span>
                <span class="${score.value > 80 ? 'text-primary' : 'text-gray-400'}">${score.value}%</span>
            </div>
            <div class="w-full h-1.5 bg-glassBg rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full" style="width: ${score.value}%"></div>
            </div>
        `;
        scoresContainer.appendChild(div);
    });

    switchView('result');
}

async function shareResult() {
    const card = document.getElementById('result-card');
    const shareBtn = event.currentTarget;
    const originalText = shareBtn.innerHTML;
    
    shareBtn.innerHTML = '<span class="animate-pulse">Generating Image...</span>';
    
    try {
        const canvas = await html2canvas(card, {
            scale: 2, // Higher quality
            backgroundColor: '#000000',
            useCORS: true
        });

        const image = canvas.toDataURL("image/png");
        
        // Try Web Share API if mobile
        if (navigator.share) {
            try {
                // Convert base64 to blob
                const res = await fetch(image);
                const blob = await res.blob();
                const file = new File([blob], 'ai-love-result.png', { type: 'image/png' });

                await navigator.share({
                    title: 'My AI Love Analyzer Result',
                    text: 'The AI exposed me. Can you beat my score?',
                    files: [file]
                });
                shareBtn.innerHTML = originalText;
                return;
            } catch (err) {
                console.log("Web share failed, falling back to download", err);
            }
        }

        // Fallback: Download
        const link = document.createElement('a');
        link.download = 'ai-love-result.png';
        link.href = image;
        link.click();
        
        shareBtn.innerHTML = 'Downloaded! ❤️';
        setTimeout(() => shareBtn.innerHTML = originalText, 3000);

    } catch (error) {
        console.error("Error generating image:", error);
        alert("Failed to generate image.");
        shareBtn.innerHTML = originalText;
    }
}
