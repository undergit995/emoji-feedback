import React from 'react'

export default function Feedback() {
  return (
    <div>
        
        <body class="bg-zinc-950 text-white min-h-screen">
            <div class="max-w-7xl mx-auto p-8">
                <h1 class="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
                    Mini Apps Collection
                </h1>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    <!-- Profile -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Profile</h2>
                        <div class="flex flex-col items-center">
                            <div class="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-6xl mb-6">👨‍💻</div>
                            <h3 class="text-xl font-medium">Alex Rivera</h3>
                            <p class="text-zinc-400">Full Stack Developer</p>
                            <div class="mt-6 flex gap-4">
                                <button onclick="alert('Message sent!')" 
                                        class="px-6 py-2 bg-white text-black rounded-2xl font-medium hover:bg-zinc-200">Message</button>
                                <button onclick="alert('Followed!')" 
                                        class="px-6 py-2 border border-zinc-700 rounded-2xl hover:bg-zinc-800">Follow</button>
                            </div>
                        </div>
                    </div>
        
                    <!-- Counter -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Counter</h2>
                        <div class="text-center">
                            <div id="counter" class="text-8xl font-bold mb-8 text-white">0</div>
                            <div class="flex gap-4 justify-center">
                                <button onclick="dec()" 
                                        class="w-16 h-16 bg-red-500 hover:bg-red-600 rounded-2xl text-3xl font-bold">-</button>
                                <button onclick="resetCounter()" 
                                        class="px-8 py-4 bg-zinc-700 hover:bg-zinc-600 rounded-2xl">Reset</button>
                                <button onclick="inc()" 
                                        class="w-16 h-16 bg-emerald-500 hover:bg-emerald-600 rounded-2xl text-3xl font-bold">+</button>
                            </div>
                        </div>
                    </div>
        
                    <!-- Todo -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Todo List</h2>
                        <div class="flex gap-2 mb-4">
                            <input id="todoInput" 
                                   class="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 focus:outline-none focus:border-violet-500"
                                   placeholder="Add new task..." onkeypress="if(event.key==='Enter') addTodo()">
                            <button onclick="addTodo()" 
                                    class="bg-violet-600 hover:bg-violet-700 px-6 rounded-2xl">Add</button>
                        </div>
                        <ul id="todoList" class="space-y-2 max-h-64 overflow-auto"></ul>
                    </div>
        
                    <!-- Even Odd -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Even or Odd</h2>
                        <div class="text-center">
                            <input id="numInput" type="number" 
                                   class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 text-3xl text-center mb-6 focus:outline-none focus:border-violet-500"
                                   placeholder="Enter number">
                            <button onclick="checkEvenOdd()" 
                                    class="w-full bg-white text-black py-4 rounded-2xl font-semibold text-lg hover:bg-zinc-200">Check</button>
                            <div id="evenOddResult" class="mt-6 text-2xl font-medium min-h-[2.5rem]"></div>
                        </div>
                    </div>
        
                    <!-- Speedometer -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Speedometer</h2>
                        <div class="relative mx-auto w-48 h-48">
                            <div class="absolute inset-0 border-8 border-zinc-700 rounded-full"></div>
                            <div id="speedNeedle" 
                                 class="absolute top-1/2 left-1/2 w-2 h-20 bg-red-500 origin-bottom transform -translate-x-1/2 transition-transform"
                                 style="transform: rotate(180deg);"></div>
                            <div class="absolute inset-0 flex items-center justify-center">
                                <div id="speedValue" class="text-6xl font-bold">0</div>
                            </div>
                        </div>
                        <div class="flex gap-3 mt-8">
                            <button onclick="changeSpeed(-20)" 
                                    class="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl">-20</button>
                            <button onclick="changeSpeed(20)" 
                                    class="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-2xl">+20</button>
                        </div>
                    </div>
        
                    <!-- Emoji Feedback -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">How was your day?</h2>
                        <div class="flex justify-center gap-8 text-6xl">
                            <button onclick="feedback('😊')" class="hover:scale-125 transition">😊</button>
                            <button onclick="feedback('😐')" class="hover:scale-125 transition">😐</button>
                            <button onclick="feedback('😢')" class="hover:scale-125 transition">😢</button>
                        </div>
                        <p id="feedbackText" class="text-center mt-8 text-xl font-medium"></p>
                    </div>
        
                    <!-- Fruit Eat -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Eat the Fruit</h2>
                        <div class="text-center">
                            <div id="fruit" class="text-9xl cursor-pointer mb-8 transition hover:scale-110" onclick="eatFruit()">🍎</div>
                            <div class="text-3xl font-bold" id="score">Score: 0</div>
                        </div>
                    </div>
        
                    <!-- Letter Count -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Letter Counter</h2>
                        <textarea id="textArea" 
                                  class="w-full h-32 bg-zinc-800 border border-zinc-700 rounded-3xl p-6 focus:outline-none focus:border-violet-500"
                                  placeholder="Type something..."></textarea>
                        <div class="mt-4 flex justify-between text-sm">
                            <span class="text-zinc-400">Characters: <span id="charCount" class="font-mono">0</span></span>
                            <span class="text-zinc-400">Words: <span id="wordCount" class="font-mono">0</span></span>
                        </div>
                    </div>
        
                    <!-- Random Number -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Random Number</h2>
                        <div class="text-center">
                            <div id="randomNum" class="text-8xl font-bold mb-8 text-emerald-400">42</div>
                            <button onclick="generateRandom()" 
                                    class="w-full py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl font-bold text-xl">Generate New</button>
                        </div>
                    </div>
        
                    <!-- Theme Switch -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Theme Switcher</h2>
                        <div class="flex justify-center gap-6">
                            <button onclick="setTheme('light')" 
                                    class="px-8 py-6 bg-white text-black rounded-3xl text-2xl">☀️ Light</button>
                            <button onclick="setTheme('dark')" 
                                    class="px-8 py-6 bg-zinc-800 rounded-3xl text-2xl">🌙 Dark</button>
                        </div>
                    </div>
        
                    <!-- Coin Toss -->
                    <div class="app-card bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
                        <h2 class="text-2xl font-semibold mb-6 text-center">Coin Toss</h2>
                        <div class="text-center">
                            <div id="coin" onclick="tossCoin()" 
                                 class="text-9xl mx-auto cursor-pointer transition-transform duration-700 inline-block">🪙</div>
                            <button onclick="tossCoin()" 
                                    class="mt-8 px-10 py-4 bg-yellow-500 text-black font-bold rounded-2xl">TOSS COIN</button>
                            <p id="coinResult" class="mt-6 text-xl font-medium"></p>
                        </div>
                    </div>
        
                </div>
            </div>
        
            <script>
                // Counter
                let count = 0;
                const counterEl = document.getElementById('counter');
                function inc() { count++; counterEl.textContent = count; }
                function dec() { count--; counterEl.textContent = count; }
                function resetCounter() { count = 0; counterEl.textContent = count; }
        
                // Todo
                function addTodo() {
                    const input = document.getElementById('todoInput');
                    const list = document.getElementById('todoList');
                    if (!input.value.trim()) return;
                    
                    const li = document.createElement('li');
                    li.className = "bg-zinc-800 px-5 py-3 rounded-2xl flex justify-between items-center group";
                    li.innerHTML = `
                        <span>${input.value}</span>
                        <button onclick="this.parentElement.remove()" 
                                class="text-red-400 opacity-0 group-hover:opacity-100">✕</button>
                    `;
                    list.appendChild(li);
                    input.value = '';
                }
        
                // Even Odd
                function checkEvenOdd() {
                    const num = parseInt(document.getElementById('numInput').value);
                    const result = document.getElementById('evenOddResult');
                    if (isNaN(num)) {
                        result.textContent = "Please enter a number";
                        result.style.color = "#f87171";
                        return;
                    }
                    const isEven = num % 2 === 0;
                    result.textContent = `${num} is ${isEven ? 'Even' : 'Odd'}`;
                    result.style.color = isEven ? "#34d399" : "#f472b6";
                }
        
                // Speedometer
                let speed = 0;
                function changeSpeed(delta) {
                    speed = Math.max(0, Math.min(200, speed + delta));
                    document.getElementById('speedValue').textContent = speed;
                    const rotation = 180 - (speed / 200) * 180;
                    document.getElementById('speedNeedle').style.transform = `rotate(${rotation}deg)`;
                }
        
                // Emoji Feedback
                function feedback(emoji) {
                    const texts = {
                        '😊': "Glad you're having a great day! 🎉",
                        '😐': "Hope things get better soon ✨",
                        '😢': "Sending you a big hug 🤗"
                    };
                    document.getElementById('feedbackText').textContent = texts[emoji];
                }
        
                // Fruit Eat
                let score = 0;
                const fruits = ['🍎','🍌','🍇','🍓','🥝','🍊','🍉'];
                function eatFruit() {
                    score++;
                    document.getElementById('score').textContent = `Score: ${score}`;
                    document.getElementById('fruit').textContent = fruits[Math.floor(Math.random()*fruits.length)];
                }
        
                // Letter Count
                const textArea = document.getElementById('textArea');
                textArea.addEventListener('input', () => {
                    const text = textArea.value;
                    document.getElementById('charCount').textContent = text.length;
                    document.getElementById('wordCount').textContent = text.trim().split(/\s+/).filter(Boolean).length;
                });
        
                // Random Number
                function generateRandom() {
                    const num = Math.floor(Math.random() * 100) + 1;
                    document.getElementById('randomNum').textContent = num;
                }
        
                // Theme Switch
                function setTheme(theme) {
                    if (theme === 'light') {
                        document.documentElement.style.setProperty('color-scheme', 'light');
                        alert("Light theme applied (demo)");
                    } else {
                        document.documentElement.style.setProperty('color-scheme', 'dark');
                        alert("Dark theme active");
                    }
                }
        
                // Coin Toss
                function tossCoin() {
                    const coin = document.getElementById('coin');
                    const result = document.getElementById('coinResult');
                    
                    coin.style.transform = 'rotateY(720deg)';
                    
                    setTimeout(() => {
                        const isHeads = Math.random() > 0.5;
                        coin.textContent = isHeads ? '🪙' : '🌑';
                        result.textContent = isHeads ? "Heads!" : "Tails!";
                        coin.style.transform = 'rotateY(0deg)';
                    }, 700);
                }
        
                // Initialize
                window.onload = () => {
                    generateRandom();
                    changeSpeed(60);
                };
            </script>
        </body>
    </div>
  )
}
