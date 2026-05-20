// --- MOCK DATABASE: TEAM INDORE ROSTER ---
const roster = [
    {
        id: 'P01',
        name: 'Aarav Rathore',
        role: 'Captain • Top-order Batter',
        age: 22, height: "6'0\"", weight: '74 kg',
        xFactor: 'Performs better under pressure; strike rate rises in crunch overs.',
        traits: 'Calm, tactical, fearless against pace, natural leader.',
        history: "Aarav grew up playing cricket in narrow lanes where precision mattered more than power. His leadership developed naturally as younger kids followed his tactical instincts. Despite financial struggles, he stayed focused on balancing studies and cricket, eventually becoming the emotional backbone of Indore Invincible.",
        stats: { average: 48.5, strikeRate: 135.2, economy: '-', wickets: '-' },
        performance: { past: 92, present: 88 },
        growthData: [75, 82, 88, 92, 88],
        prediction: "Expected to anchor the innings and lead from the front.",
        spritePos: "0% 0%" // Row 1, Col 1
    },
    {
        id: 'P02',
        name: 'Kabir Ansari',
        role: 'Fast Bowler',
        age: 21, height: "6'2\"", weight: '78 kg',
        xFactor: 'Deadly yorkers at 145+ KPH in death overs.',
        traits: 'Aggressive, relentless, emotionally explosive.',
        history: "Kabir discovered his pace bowling talent during monsoon street matches played on muddy grounds. Coaches initially ignored him due to lack of formal training, but his relentless hard work and explosive speed earned recognition through advanced performance tracking systems.",
        stats: { average: '-', strikeRate: '-', economy: 6.8, wickets: 45 },
        performance: { past: 85, present: 95 },
        growthData: [70, 75, 85, 90, 95],
        prediction: "Expected to pick 2+ wickets in the death overs.",
        spritePos: "20% 0%" // Row 1, Col 2
    },
    {
        id: 'P03',
        name: 'Vihaan Iyer',
        role: 'Opening Batter',
        age: 20, height: "5'11\"", weight: '70 kg',
        xFactor: 'Elite powerplay acceleration.',
        traits: 'Stylish, instinctive, flashy, crowd favorite.',
        history: "Vihaan became famous in local tournaments for fearless attacking shots using a plastic bat on concrete pitches. His fearless mindset and natural timing made him one of the most exciting young batters in the region, attracting massive attention from scouts.",
        stats: { average: 32.1, strikeRate: 168.4, economy: '-', wickets: '-' },
        performance: { past: 88, present: 90 },
        growthData: [85, 86, 88, 87, 90],
        prediction: "Expected to explode in the powerplay and score a quickfire 30.",
        spritePos: "40% 0%" // Row 1, Col 3
    },
    {
        id: 'P04',
        name: 'Dev Malhotra',
        role: 'Wicketkeeper-Batter',
        age: 23, height: "5'9\"", weight: '72 kg',
        xFactor: 'Lightning stumpings and improvisation shots.',
        traits: 'Energetic, humorous, emotionally uplifting.',
        history: "Dev spent his childhood watching legendary wicketkeepers while practicing with homemade gloves. His energetic personality and quick reflexes made him indispensable in local teams. He brings positivity and confidence even during high-pressure moments.",
        stats: { average: 35.2, strikeRate: 152.5, economy: '-', wickets: '-' },
        performance: { past: 85, present: 80 },
        growthData: [70, 75, 82, 85, 80],
        prediction: "Expected to execute lightning stumpings and improvise boundaries.",
        spritePos: "60% 0%" // Row 1, Col 4
    },
    {
        id: 'P05',
        name: 'Rihan Sheikh',
        role: 'Middle-order Finisher',
        age: 24, height: "6'1\"", weight: '80 kg',
        xFactor: 'Highest six-hitting efficiency under pressure.',
        traits: 'Silent, intimidating, composed.',
        history: "Rihan worked alongside his father in a small workshop before training every evening under dim floodlights. Known for his calmness, he built a reputation as a dependable finisher capable of handling intense pressure situations with remarkable composure.",
        stats: { average: 42.0, strikeRate: 175.5, economy: '-', wickets: '-' },
        performance: { past: 89, present: 84 },
        growthData: [80, 85, 90, 88, 84],
        prediction: "Expected to chase any target required in the final 3 overs.",
        spritePos: "80% 0%" // Row 1, Col 5
    },
    {
        id: 'P06',
        name: 'Arjun Solanki',
        role: 'All-Rounder',
        age: 22, height: "6'0\"", weight: '76 kg',
        xFactor: 'Momentum-shifting overs and clutch partnerships.',
        traits: 'Gritty, dependable, selfless.',
        history: "Arjun was never considered naturally gifted, but his discipline and determination separated him from others. He trained longer than anyone else and slowly transformed into a reliable all-rounder capable of changing games through effort and consistency.",
        stats: { average: 28.5, strikeRate: 145.0, economy: 7.8, wickets: 45 },
        performance: { past: 88, present: 88 },
        growthData: [85, 86, 88, 87, 88],
        prediction: "Expected to bowl 4 tight overs and hold the middle order.",
        spritePos: "100% 0%" // Row 1, Col 6
    },
    {
        id: 'P07',
        name: 'Yashveer Chauhan',
        role: 'Spin Bowler',
        age: 21, height: "5'10\"", weight: '68 kg',
        xFactor: 'Reads batters using AI-assisted pattern recognition.',
        traits: 'Intelligent, deceptive, patient.',
        history: "Yashveer learned spin bowling using worn-out tennis balls on uneven surfaces. His creativity in developing variations made him difficult to read. Combined with analytical thinking, he evolved into a modern spinner who studies opponents deeply.",
        stats: { average: '-', strikeRate: '-', economy: 6.2, wickets: 68 },
        performance: { past: 87, present: 92 },
        growthData: [65, 78, 85, 88, 92],
        prediction: "Expected to choke the run flow and take 2 crucial wickets in the middle overs.",
        spritePos: "0% 100%" // Row 2, Col 1
    },
    {
        id: 'P08',
        name: "Aditya 'Aadrox' Sen",
        role: 'Tactical Analyst Player',
        age: 20, height: "5'11\"", weight: '71 kg',
        xFactor: 'Predicts opposition weaknesses in real time.',
        traits: 'Strategic, observant, visionary.',
        history: "Aditya, known as Aadrox, blended his passion for gaming, analytics, and cricket into a unique tactical mindset. He studies match patterns obsessively and uses data-driven approaches to identify weaknesses that others fail to notice during matches.",
        stats: { average: 25.4, strikeRate: 130.0, economy: '-', wickets: '-' },
        performance: { past: 80, present: 85 },
        growthData: [75, 78, 80, 82, 85],
        prediction: "Expected to call tactical audibles that change fielding placements effectively.",
        spritePos: "20% 100%" // Row 2, Col 2
    },
    {
        id: 'P09',
        name: 'Samarjit Dutta',
        role: 'Left-arm Swing Bowler',
        age: 23, height: "6'1\"", weight: '77 kg',
        xFactor: 'New-ball swing under humid conditions.',
        traits: 'Disciplined, intense, emotionally controlled.',
        history: "Samarjit mastered swing bowling during humid monsoon evenings in local grounds. His disciplined training habits and emotional control helped him become a dangerous new-ball specialist capable of troubling even the best batters.",
        stats: { average: '-', strikeRate: '-', economy: 7.1, wickets: 55 },
        performance: { past: 80, present: 86 },
        growthData: [60, 68, 75, 82, 86],
        prediction: "Expected to swing the new ball and pick 1-2 wickets in the first 6 overs.",
        spritePos: "40% 100%" // Row 2, Col 3
    },
    {
        id: 'P10',
        name: 'Zaid Khan',
        role: 'Utility Fielder & Impact Sub',
        age: 19, height: "5'10\"", weight: '69 kg',
        xFactor: 'Unreal reflex catches and run-outs.',
        traits: 'Athletic, fearless, unpredictable.',
        history: "Zaid developed extraordinary athleticism through street sports and parkour-inspired movement. His fearless fielding and lightning-fast reflexes quickly made him one of the most entertaining and impactful young players on the team.",
        stats: { average: 15.0, strikeRate: 120.0, economy: '-', wickets: '-' },
        performance: { past: 75, present: 85 },
        growthData: [50, 60, 70, 80, 85],
        prediction: "Expected to save 15+ runs in the field and affect a crucial run-out.",
        spritePos: "60% 100%" // Row 2, Col 4
    },
    {
        id: 'P11',
        name: 'Neel Verma',
        role: 'Mystery Spinner',
        age: 24, height: "6'0\"", weight: '75 kg',
        xFactor: 'Unreadable variations detected only after release.',
        traits: 'Mysterious, calm, analytical.',
        history: "Neel faced repeated rejection because selectors struggled to understand his unconventional bowling action. Instead of quitting, he refined his mystery spin techniques independently until data analysis finally validated his unique talent and potential.",
        stats: { average: '-', strikeRate: '-', economy: 6.9, wickets: 40 },
        performance: { past: 78, present: 82 },
        growthData: [60, 65, 75, 78, 82],
        prediction: "Expected to bowl tight overs and take 1-2 mystery wickets.",
        spritePos: "80% 100%" // Row 2, Col 5
    }
];

// Opponents Power DB
const opponents = {
    'CSK': { name: 'Chennai Super Kings', power: 86 },
    'MI': { name: 'Mumbai Indians', power: 89 },
    'RCB': { name: 'Royal Challengers Bangalore', power: 85 },
    'KKR': { name: 'Kolkata Knight Riders', power: 87 },
    'RR': { name: 'Rajasthan Royals', power: 84 },
    'GT': { name: 'Gujarat Titans', power: 88 }
};

// --- APP STATE & LOGIC ---
let teamPowerIndex = 0;

// Initialize App
function initApp() {
    calculateTeamPower();
    renderPlayerList();
    
    // Default Opponent Selection
    updatePrediction();
}

function calculateTeamPower() {
    // Average of present form + slight weight of past performance
    let totalScore = 0;
    roster.forEach(p => {
        totalScore += (p.performance.present * 0.7) + (p.performance.past * 0.3);
    });
    teamPowerIndex = (totalScore / roster.length).toFixed(1);
    
    document.getElementById('team-power-index').innerText = teamPowerIndex;
}

// --- DOM ELEMENTS & EVENT LISTENERS ---
const landingPage = document.getElementById('landing-page');
const commandCenter = document.getElementById('command-center');
const enterBtn = document.getElementById('enter-command-center-btn');
const playerListDiv = document.getElementById('player-list');
const detailPanel = document.getElementById('player-detail-panel');
const opponentSelect = document.getElementById('opponent-select');
const preMatchPrediction = document.getElementById('pre-match-prediction');
const simulateBtn = document.getElementById('simulate-match-btn');
const resultArea = document.getElementById('match-result-area');
const tabBtns = document.querySelectorAll('.tab-btn');
const viewContents = document.querySelectorAll('.view-content');

enterBtn.addEventListener('click', () => {
    landingPage.classList.remove('active');
    commandCenter.classList.add('active');
});

// Tab Switching Logic
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(t => t.classList.remove('active'));
        viewContents.forEach(v => {
            v.classList.remove('active');
            v.classList.add('hidden');
        });
        
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        const targetView = document.getElementById(targetId);
        targetView.classList.remove('hidden');
        targetView.classList.add('active');
    });
});

opponentSelect.addEventListener('change', updatePrediction);

simulateBtn.addEventListener('click', simulateMatch);

// --- RENDERING ---
function renderPlayerList() {
    playerListDiv.innerHTML = '';
    roster.forEach(player => {
        const item = document.createElement('div');
        item.className = 'player-list-item';
        item.innerHTML = `
            <h4>${player.name} <span style="color:var(--text-muted); font-size:0.8rem; font-weight:normal;">(${player.role})</span></h4>
            <p>Form: <span class="${player.performance.present >= 90 ? 'glow-text' : ''}">${player.performance.present}</span> | Rating: ${player.performance.past}</p>
        `;
        item.addEventListener('click', () => renderPlayerDetail(player));
        playerListDiv.appendChild(item);
    });
}

function renderPlayerDetail(player) {
    detailPanel.innerHTML = `
        <div class="detail-header" style="align-items: flex-start;">
            <div style="display: flex; gap: 20px;">
                <div style="width: 120px; height: 120px; border-radius: 50%; border: 2px solid var(--primary-neon); background-image: url('Team PLayers.jpeg'); background-size: 600% 200%; background-position: ${player.spritePos}; box-shadow: 0 0 15px rgba(0,240,255,0.5);"></div>
                <div>
                    <h1>${player.name}</h1>
                    <div class="detail-role">${player.role}</div>
                    <div style="color: var(--text-muted); font-size: 0.9rem; margin-top: 5px;">
                        Age: ${player.age} | Height: ${player.height} | Weight: ${player.weight}
                    </div>
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-size: 0.8rem; color: var(--text-muted);">Current Form</div>
                <div class="glow-text" style="font-size: 2.5rem; font-weight: 800;">${player.performance.present}</div>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <span class="label">Batting Avg</span>
                <span class="val">${player.stats.average}</span>
            </div>
            <div class="stat-card">
                <span class="label">Strike Rate</span>
                <span class="val">${player.stats.strikeRate}</span>
            </div>
            <div class="stat-card">
                <span class="label">Bowling Econ</span>
                <span class="val">${player.stats.economy}</span>
            </div>
            <div class="stat-card">
                <span class="label">Wickets</span>
                <span class="val">${player.stats.wickets}</span>
            </div>
        </div>

        <div class="history-section">
            <div style="background: rgba(255, 0, 127, 0.1); padding: 15px; border-radius: 8px; border-left: 4px solid var(--accent-pink); margin-bottom: 20px;">
                <strong style="color: var(--accent-pink); display:block; margin-bottom: 5px;">X-Factor</strong>
                ${player.xFactor}
            </div>
            
            <p style="color: var(--primary-neon); font-size: 1.1rem; margin-bottom: 15px;"><strong>Traits:</strong> ${player.traits}</p>

            <h3>Background Story</h3>
            <p style="color: #bbb; line-height: 1.5; margin-bottom: 15px;">${player.history}</p>
        </div>

        <div class="prediction-alert">
            <strong style="color: var(--primary-neon); display:block; margin-bottom: 5px;">AI Prediction for Next Match:</strong>
            ${player.prediction}
        </div>

        <div style="margin-top: 20px; background: rgba(0,0,0,0.4); padding: 15px; border-radius: 8px; border: 1px solid var(--glass-border);">
            <h3 style="color: var(--primary-neon); margin-bottom: 10px;">Performance Growth (Last 5 Matches)</h3>
            <canvas id="player-chart" height="100"></canvas>
        </div>
    `;

    // Initialize Chart.js
    if (window.playerChartInstance) {
        window.playerChartInstance.destroy();
    }
    const ctx = document.getElementById('player-chart').getContext('2d');
    window.playerChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Match -4', 'Match -3', 'Match -2', 'Match -1', 'Current'],
            datasets: [{
                label: 'Performance Rating',
                data: player.growthData,
                borderColor: '#00f0ff',
                backgroundColor: 'rgba(0, 240, 255, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    min: 40,
                    max: 100,
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    ticks: { color: '#888' }
                },
                x: {
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    ticks: { color: '#888' }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// --- MATCH SIMULATION LOGIC ---
function updatePrediction() {
    const oppKey = opponentSelect.value;
    const opp = opponents[oppKey];
    const indorePower = parseFloat(teamPowerIndex);
    const oppPower = opp.power;
    
    const diff = indorePower - oppPower;
    
    let prob = 50;
    if (diff > 0) {
        prob = 50 + (diff * 3); // arbitrarily scale the diff
    } else {
        prob = 50 - (Math.abs(diff) * 3);
    }
    
    // Cap probabilities
    if (prob > 95) prob = 95;
    if (prob < 5) prob = 5;

    preMatchPrediction.innerHTML = `Win Probability against ${opp.name}: <strong class="glow-text">${prob.toFixed(1)}%</strong>`;
}

function simulateMatch() {
    // Hide result area to reset animation
    resultArea.classList.add('hidden');
    
    // Button state
    simulateBtn.innerText = "SIMULATING...";
    simulateBtn.disabled = true;
    simulateBtn.classList.remove('pulse');

    setTimeout(() => {
        const oppKey = opponentSelect.value;
        const opp = opponents[oppKey];
        const indoreBasePower = parseFloat(teamPowerIndex);
        const oppBasePower = opp.power;

        // Add 10% RNG factor
        const indoreFinalPower = indoreBasePower * (1 + (Math.random() * 0.2 - 0.1));
        const oppFinalPower = oppBasePower * (1 + (Math.random() * 0.2 - 0.1));

        // Generate arbitrary T20 scores based on power
        // 140 base score + power modifier + RNG
        const indoreRuns = Math.floor(130 + (indoreFinalPower * 0.6) + (Math.random() * 40));
        const oppRuns = Math.floor(130 + (oppFinalPower * 0.6) + (Math.random() * 40));

        let winner = "Tie!";
        let winnerColor = "var(--text-main)";
        
        if (indoreRuns > oppRuns) {
            winner = "INDORE INVINCIBLES WIN! 🏆";
            winnerColor = "var(--primary-neon)";
            // update form tracker logic arbitrarily
            document.getElementById('team-form').innerText = "W-L-W-W-W";
        } else if (oppRuns > indoreRuns) {
            winner = `${opp.name.toUpperCase()} WIN`;
            winnerColor = "var(--accent-pink)";
            document.getElementById('team-form').innerText = "L-W-L-W-L";
        }

        // Pick random impact player from roster
        const impactPlayer = roster[Math.floor(Math.random() * roster.length)];
        let impactReason = "Scored crucial runs in the middle overs.";
        if (impactPlayer.role === 'Bowler') impactReason = "Picked up 3 wickets in the powerplay.";
        if (impactPlayer.role === 'All-Rounder') impactReason = "Changed the game with bat and ball.";

        // Update DOM
        document.getElementById('indore-score').innerText = indoreRuns;
        document.getElementById('opponent-name').innerText = opp.name;
        document.getElementById('opponent-score').innerText = oppRuns;
        
        const winnerText = document.getElementById('match-winner-text');
        winnerText.innerText = winner;
        winnerText.style.color = winnerColor;
        winnerText.style.textShadow = winnerColor === "var(--primary-neon)" ? "0 0 10px rgba(0,240,255,0.5)" : "0 0 10px rgba(255,0,127,0.5)";

        document.getElementById('impact-player-text').innerText = `${impactPlayer.name} - ${impactReason}`;

        // Show result
        resultArea.classList.remove('hidden');
        
        // Reset button
        simulateBtn.innerText = "SIMULATE MATCH";
        simulateBtn.disabled = false;
        simulateBtn.classList.add('pulse');

    }, 1500); // 1.5s delay for tension
}

// Start
initApp();
