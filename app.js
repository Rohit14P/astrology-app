const zodiacSigns = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces"
];


const compliments = [
    "You have a natural glow that lights up the room.",
    "Your energy is truly contagious.",
    "You make people feel heard and valued.",
    "There’s something special about the way you think.",
    "You always find the bright side of any situation.",
    "Your smile can turn a bad day around.",
    "You’re more capable than you realize.",
    "You have an incredible sense of style.",
    "Your presence makes things better.",
    "You radiate calm and confidence.",
    "You bring joy wherever you go.",
    "People feel safe around you.",
    "You have a heart that understands.",
    "Your laugh is pure magic.",
    "You turn dreams into action.",
    "You inspire others just by being you.",
    "You see beauty where others miss it.",
    "Your determination is admirable.",
    "You’re a magnet for good things.",
    "You’re not afraid to be real.",
    "You make kindness look easy.",
    "You handle challenges like a boss.",
    "Your creativity knows no bounds.",
    "You make ordinary moments extraordinary.",
    "You’re proof that good people exist.",
    "You have a way of making life sweeter.",
    "You lift others up without even trying.",
    "Your voice deserves to be heard.",
    "You bring out the best in people.",
    "You’re one of a kind — in the best way.",
    "The world is better with you in it."
];

const victimCardCompliments = [
    "You deserve an award for surviving that minor inconvenience.",
    "No one suffers like you — truly iconic.",
    "You’ve mastered the art of dramatic exits. Bravo!",
    "You make overthinking look elegant.",
    "Only you could turn a tiny delay into a full emotional arc.",
    "You carry the weight of the world… and still look fabulous.",
    "You're a walking soap opera, and we love it.",
    "No one plays the victim card with such grace and flair.",
    "You’ve turned ‘slightly offended’ into a lifestyle. Respect.",
    "The spotlight follows you naturally, even in your struggles.",
    "You bring main character energy to every meltdown.",
    "You're not overreacting — you're just expressing art.",
    "Even your bad days deserve a soundtrack.",
    "If dramatic storytelling were a sport, you’d be world champ.",
    "You cry beautifully. It’s honestly impressive.",
    "You make emotional chaos look like performance art.",
    "You turn every ‘ugh’ moment into a plot twist.",
    "Even your complaints are entertaining.",
    "You should teach a masterclass in passive-aggressive sighs.",
    "The world isn't ready for the movie version of your struggle.",
    "You're not sensitive — you're emotionally gifted.",
    "Tears, drama, flair — you serve it all with elegance.",
    "You make minor setbacks look like tragic poetry.",
    "Even Mercury retrograde is jealous of your energy.",
    "You’re the reason dramatic monologues still matter.",
    "No one storms out like you — pure talent.",
    "You didn’t ask for this life, but you’re playing the role perfectly.",
    "You’re the definition of 'emotionally iconic'.",
    "You radiate 'I deserve better' energy. And you’re right.",
    "You're not extra — the world is just underwhelming.",
    "Every sigh you let out is basically a sonnet."
];

const futurePredictions = [
    "Wealth Expansion",
    "Unexpected Opportunity",
    "Global Travel",
    "New Partnership",
    "Digital Breakthrough",
    "Inner Peace",
    "Reputation Boost",
    "Financial Clarity",
    "Luxury Lifestyle",
    "Creative Explosion",
    "Leadership Rise",
    "Hidden Talent Awakens",
    "Golden Investment",
    "Sudden Recognition",
    "Healing Energy",
    "Powerful Alignment",
    "Influence Growth",
    "Spiritual Upgrade",
    "Magnetic Attraction",
    "Legacy Creation",
    "Emotional Freedom",
    "Vision Manifested",
    "Tech Innovation",
    "Bold Decision",
    "Epic Achievement",
    "New Beginnings",
    "Unshakable Confidence",
    "Level-Up Moment",
    "Fame Incoming",
    "Dream Deal",
    "Mindset Shift"
];
const form = document.getElementById("astroForm");
form.addEventListener("submit", (Event) => {
    Event.preventDefault();

    const Name = document.getElementById("fname").value;
    const SurName = document.getElementById("lname").value;
    const day = Number(document.getElementById("day").value);
    const Month = Number(document.getElementById("month").value);
    const Year = Number(document.getElementById("year").value);

    const first_massage = `Hello ${Name} ${SurName}`;
    const second_massage = `Your Zodiac sign is ${zodiacSigns[Month - 1]}`;
    
    const third_massage = compliments[day - 1]; // Fix: access array, not string
    const index1 = Math.floor(Math.random() * 31); // renamed to avoid redeclaration
    const fourth_massage = victimCardCompliments[index1]; // Fix: use value from array

    const index2 = (day * Month * Year) % futurePredictions.length; // Fix: no duplicate let
    const fifth_massage = futurePredictions[index2];

    // Fix: correct 'innertext' to 'innerText' & assume 'result' exists in HTML
    document.getElementById("result").innerText = 
        `${first_massage}\n${second_massage}\n${third_massage}\n${fourth_massage}\nPrediction: ${fifth_massage}`;
})
