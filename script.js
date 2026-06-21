/* ===================================
   SECTION NAVIGATION
=================================== */

function showSection(sectionId){

    const sections =
    document.querySelectorAll(
    ".content-section"
    );

    sections.forEach(section=>{

        section.classList.remove(
        "active"
        );

    });

    document
    .getElementById(sectionId)
    .classList.add("active");
}

/* ===================================
   POPUP SYSTEM
=================================== */

function showPopup(message){

    const popup =
    document.getElementById(
    "popup"
    );

    popup.innerText = message;

    popup.style.display =
    "block";

    setTimeout(()=>{

        popup.style.display =
        "none";

    },2500);
}

/* ===================================
   MOOD TRACKER
=================================== */

function setMood(mood){

    document
    .getElementById(
    "currentMood"
    )
    .innerText = mood;

    document
    .getElementById(
    "dashboardMood"
    )
    .innerText = mood;

    document
    .getElementById(
    "badge1"
    )
    .innerText =
    "🏅 Mood Explorer";

    /* Dynamic Themes */

    if(mood==="Happy"){

        document.body.style.background =
        "linear-gradient(135deg,#fef9c3,#fde68a,#fcd34d)";
    }

    else if(mood==="Peaceful"){

        document.body.style.background =
        "linear-gradient(135deg,#dbeafe,#bfdbfe,#93c5fd)";
    }

    else if(mood==="Sad"){

        document.body.style.background =
        "linear-gradient(135deg,#cbd5e1,#94a3b8,#64748b)";
    }

    else if(mood==="Anxious"){

        document.body.style.background =
        "linear-gradient(135deg,#fbcfe8,#f9a8d4,#ec4899)";
    }

    else if(mood==="Excited"){

        document.body.style.background =
        "linear-gradient(135deg,#fca5a5,#f97316,#facc15)";
    }

    else{

        document.body.style.background =
        "linear-gradient(135deg,#ddd6fe,#a78bfa,#8b5cf6)";
    }

    showPopup(
    "🌸 Mood Updated!"
    );

    updateAnalytics();
}

/* ===================================
   MOOD INTENSITY
=================================== */

const moodSlider =
document.getElementById(
"moodIntensity"
);

if(moodSlider){

    moodSlider.oninput =
    function(){

        document
        .getElementById(
        "intensityValue"
        )
        .innerText =
        this.value;

    };
}

/* ===================================
   WELLNESS ANALYZER
=================================== */

function analyzeWellness(){

    const sleep =
    parseInt(
    document.getElementById(
    "sleepQuality"
    ).value
    );

    const stress =
    parseInt(
    document.getElementById(
    "stressLevel"
    ).value
    );

    const energy =
    parseInt(
    document.getElementById(
    "energyLevel"
    ).value
    );

    const score =
    Math.floor(
    (sleep + energy - stress)
    * 10
    );

    let result = "";

    if(score>80){

        result =
        "🌸 Excellent Wellness";
    }

    else if(score>50){

        result =
        "🌷 Moderate Wellness";
    }

    else{

        result =
        "🌱 Needs Attention";
    }

    document
    .getElementById(
    "wellnessResult"
    )
    .innerText =
    result;

    showPopup(
    "💖 Wellness Updated"
    );

    updateAnalytics();
}

/* ===================================
   JOURNAL SYSTEM
=================================== */

function saveJournal(){

    const text =
    document.getElementById(
    "journalText"
    ).value;

    localStorage.setItem(
    "journalEntry",
    text
    );

    document
    .getElementById(
    "journalStatus"
    )
    .innerText =
    "✅ Journal Saved";

    showPopup(
    "📝 Journal Saved"
    );
}

/* ===================================
   LOAD JOURNAL
=================================== */

window.onload = function(){

    const saved =
    localStorage.getItem(
    "journalEntry"
    );

    if(saved){

        document
        .getElementById(
        "journalText"
        )
        .value =
        saved;
    }
}

/* ===================================
   SLEEP INTELLIGENCE
=================================== */

const sleepSlider =
document.getElementById(
"sleepHours"
);

if(sleepSlider){

    sleepSlider.oninput =
    function(){

        document
        .getElementById(
        "sleepDisplay"
        )
        .innerText =
        this.value +
        " Hours";

    };
}

function analyzeSleep(){

    const hours =
    parseInt(
    document.getElementById(
    "sleepHours"
    ).value
    );

    let message = "";

    let score = 0;

    if(hours>=8){

        message =
        "🌙 Excellent Sleep";

        score = 100;
    }

    else if(hours>=6){

        message =
        "🌸 Good Sleep";

        score = 75;
    }

    else{

        message =
        "😴 Poor Sleep";

        score = 40;
    }

    document
    .getElementById(
    "sleepResult"
    )
    .innerText =
    message;

    document
    .getElementById(
    "dashboardSleep"
    )
    .innerText =
    score + "%";

    document
    .getElementById(
    "analyticsSleep"
    )
    .innerText =
    score + "%";

    if(score===100){

        document
        .getElementById(
        "badge3"
        )
        .innerText =
        "🌙 Sleep Master";
    }

    showPopup(
    "🌙 Sleep Updated"
    );

    updateAnalytics();
}

/* ===================================
   HYDRATION TRACKER
=================================== */

let water = 0;

function drinkWater(){

    if(water<8){

        water++;
    }

    document
    .getElementById(
    "waterCount"
    )
    .innerText =
    water;

    document
    .getElementById(
    "dashboardWater"
    )
    .innerText =
    water + "/8";

    const percent =
    Math.floor(
    (water/8)*100
    );

    document
    .getElementById(
    "waterProgress"
    )
    .style.width =
    percent + "%";

    document
    .getElementById(
    "waterProgress"
    )
    .innerText =
    percent + "%";

    document
    .getElementById(
    "hydrationScore"
    )
    .innerText =
    percent + "%";

    if(water===8){

        document
        .getElementById(
        "badge2"
        )
        .innerText =
        "💧 Hydration Hero";

        showPopup(
        "💧 Badge Unlocked!"
        );
    }

    updateAnalytics();
}

/* ===================================
   RECOVERY PET
=================================== */

let petLevel = 1;

function upgradePet(){

    petLevel++;

    const pet =
    document.getElementById(
    "petSticker"
    );

    if(petLevel===2){

        pet.innerText =
        "🐥";
    }

    else if(petLevel===3){

        pet.innerText =
        "🦜";
    }

    else if(petLevel>=4){

        pet.innerText =
        "🦄";

        document
        .getElementById(
        "badge6"
        )
        .innerText =
        "⭐ Recovery Star";
    }

    showPopup(
    "🐣 Pet Grew!"
    );
}

/* ===================================
   EMOTIONAL GARDEN
=================================== */

let gardenLevel = 1;

function growGarden(){

    gardenLevel++;

    const garden =
    document.getElementById(
    "gardenView"
    );

    if(gardenLevel===2){

        garden.innerText =
        "🌿";
    }

    else if(gardenLevel===3){

        garden.innerText =
        "🌷";
    }

    else if(gardenLevel===4){

        garden.innerText =
        "🌸";
    }

    else if(gardenLevel>=5){

        garden.innerText =
        "🌺🌷🌸";

        document
        .getElementById(
        "badge5"
        )
        .innerText =
        "🌼 Garden Guardian";
    }

    document
    .getElementById(
    "gardenLevel"
    )
    .innerText =
    gardenLevel;

    showPopup(
    "🌼 Garden Grew!"
    );
}

/* ===================================
   DAILY GOALS
=================================== */

function updateGoals(){

    const checked =
    document.querySelectorAll(
    "#goals input:checked"
    ).length;

    document
    .getElementById(
    "goalCount"
    )
    .innerText =
    checked;

    const goalPercent =
    Math.floor(
    (checked/5)*100
    );

    document
    .getElementById(
    "goalAnalytics"
    )
    .innerText =
    goalPercent + "%";

    if(checked===5){

        document
        .getElementById(
        "badge4"
        )
        .innerText =
        "🏆 Wellness Champion";

        showPopup(
        "🏆 Wellness Champion!"
        );
    }

    updateAnalytics();
}
/* ===================================
   ANALYTICS ENGINE
=================================== */

function updateAnalytics(){

    let hydration = 0;
    let sleep = 0;
    let goals = 0;

    const hydrationText =
    document.getElementById(
    "hydrationScore"
    );

    if(hydrationText){

        hydration =
        parseInt(
        hydrationText.innerText
        ) || 0;
    }

    const sleepText =
    document.getElementById(
    "analyticsSleep"
    );

    if(sleepText){

        sleep =
        parseInt(
        sleepText.innerText
        ) || 0;
    }

    const goalText =
    document.getElementById(
    "goalAnalytics"
    );

    if(goalText){

        goals =
        parseInt(
        goalText.innerText
        ) || 0;
    }

    const recovery =
    Math.floor(
    (hydration + sleep + goals) / 3
    );

    document
    .getElementById(
    "recoveryScore"
    )
    .innerText =
    recovery + "%";

    updateRecoveryStatus(
    recovery
    );
}

/* ===================================
   RECOVERY STATUS
=================================== */

function updateRecoveryStatus(score){

    const recoveryText =
    document.getElementById(
    "overallRecovery"
    );

    if(!recoveryText) return;

    if(score >= 85){

        recoveryText.innerText =
        "🌸 Thriving Recovery";

    }

    else if(score >= 65){

        recoveryText.innerText =
        "🌷 Healthy Progress";

    }

    else if(score >= 40){

        recoveryText.innerText =
        "🌱 Recovery In Progress";

    }

    else{

        recoveryText.innerText =
        "💖 Building Healthy Habits";
    }

    if(score >= 90){

        const badge =
        document.getElementById(
        "badge4"
        );

        if(badge){

            badge.innerText =
            "🏆 Wellness Champion";
        }
    }
}

/* ===================================
   RISK ASSESSMENT
=================================== */

function checkRisk(){

    let score = 0;

    if(
    document.getElementById("q1").value
    === "Yes"
    ){
        score++;
    }

    if(
    document.getElementById("q2").value
    === "Yes"
    ){
        score++;
    }

    if(
    document.getElementById("q3").value
    === "Yes"
    ){
        score++;
    }

    if(
    document.getElementById("q4").value
    === "Yes"
    ){
        score++;
    }

    const result =
    document.getElementById(
    "riskResult"
    );

    if(score === 0){

        result.innerText =
        "🌸 Low Risk";
    }

    else if(score <= 2){

        result.innerText =
        "🌼 Moderate Risk";
    }

    else{

        result.innerText =
        "❤️ High Risk";
    }

    showPopup(
    "🚨 Assessment Complete"
    );
}

/* ===================================
   AI COMPANION
=================================== */

const companionMessages = [

"🌸 You are healing beautifully.",

"💖 Every small step counts.",

"🌷 Be kind to yourself today.",

"🌈 Progress is progress, no matter how small.",

"⭐ You are stronger than you think.",

"🌼 Recovery is not a race.",

"💧 Don't forget to stay hydrated.",

"🌙 Rest is productive too."
];

function newMotivation(){

    const randomIndex =
    Math.floor(
    Math.random() *
    companionMessages.length
    );

    document
    .getElementById(
    "aiMessage"
    )
    .innerText =
    companionMessages[randomIndex];
}

/* ===================================
   SMART WELLNESS ADVICE
=================================== */

function generateAdvice(){

    const advice = [

    "🌙 Try sleeping 8 hours tonight.",

    "💧 Drink another glass of water.",

    "🌸 Write in your journal today.",

    "🚶 Take a short walk.",

    "🎵 Listen to calming music.",

    "🧘 Practice deep breathing."
    ];

    const randomAdvice =
    advice[
    Math.floor(
    Math.random() *
    advice.length
    )
    ];

    document
    .getElementById(
    "aiMessage"
    )
    .innerText =
    randomAdvice;

    showPopup(
    "🐣 Advice Generated"
    );
}

/* ===================================
   FAMILY SUPPORT WALL
=================================== */

const supportMessages = [

"❤️ Mom: You're doing amazing.",

"🌸 Sister: Keep smiling today.",

"💖 Partner: I believe in you.",

"🌷 Family: We are proud of you.",

"⭐ Friend: Take things one day at a time.",

"🌈 You are never alone."
];

function newSupport(){

    const randomSupport =
    supportMessages[
    Math.floor(
    Math.random() *
    supportMessages.length
    )
    ];

    document
    .getElementById(
    "supportWall"
    )
    .innerText =
    randomSupport;
}

/* ===================================
   EMOTION FORECAST
=================================== */

const forecasts = [

"🌸 Positive Recovery Day",

"🌷 Calm and Balanced Day",

"🌈 Productive Wellness Day",

"💖 Gentle Self-Care Day",

"🌼 Growth and Healing Day",

"⭐ Strong Emotional Day"
];

function generateForecast(){

    const randomForecast =
    forecasts[
    Math.floor(
    Math.random() *
    forecasts.length
    )
    ];

    document
    .getElementById(
    "forecastResult"
    )
    .innerText =
    randomForecast;

    showPopup(
    "☁ Forecast Updated"
    );
}

/* ===================================
   CELEBRATION EFFECT
=================================== */

function celebrate(){

    showPopup(
    "🎉 Achievement Unlocked!"
    );

    document.body.style.transform =
    "scale(1.01)";

    setTimeout(()=>{

        document.body.style.transform =
        "scale(1)";

    },300);
}

/* ===================================
   AUTO WELLNESS CHECK
=================================== */

setInterval(()=>{

    const recovery =
    document.getElementById(
    "recoveryScore"
    );

    if(!recovery) return;

    const score =
    parseInt(
    recovery.innerText
    ) || 0;

    if(score >= 90){

        celebrate();
    }

},30000);

/* ===================================
   INITIALIZE APP
=================================== */

window.addEventListener(
"load",
()=>{

    updateAnalytics();

    generateForecast();

});