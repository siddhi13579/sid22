
// MediCare AI Healthcare Chatbot

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const clearChat = document.getElementById("clearChat");

// Emergency symptom detection
const emergencyKeywords = [
    "chest pain",
    "can't breathe",
    "cannot breathe",
    "difficulty breathing",
    "unconscious",
    "stroke",
    "face drooping",
    "slurred speech",
    "severe bleeding",
    "overdose"
];

// Generate healthcare suggestions
function getHealthcareResponse(message) {

    const text = message.toLowerCase();

    // Emergency response
    if (emergencyKeywords.some(word => text.includes(word))) {
        return `⚠️ EMERGENCY WARNING!

Your message may describe a medical emergency.

• Call 112 in India immediately.
• Go to the nearest emergency department.
• Ask someone nearby to help you.
• Do not wait for chatbot advice.

Please seek emergency medical assistance now.`;
    }

    // Fever
    if (text.includes("fever")) {
        return `🌡️ FEVER HEALTH INFORMATION

A fever can occur when your body responds to an infection or another condition.

General suggestions:

• Get enough rest.
• Drink fluids regularly.
• Monitor your temperature.
• Avoid overheating.
• Watch for worsening symptoms.

Consult a healthcare professional if your fever persists or you are concerned.

Seek urgent help for confusion, seizure, stiff neck, severe dehydration or breathing difficulty.

How long have you had the fever?`;
    }

    // Headache
    if (text.includes("headache") || text.includes("head pain")) {
        return `🤕 HEADACHE INFORMATION

Common possible causes include:

• Stress
• Dehydration
• Lack of sleep
• Eye strain
• Migraine

General suggestions:

• Rest in a quiet environment.
• Drink water.
• Take a break from screens.
• Maintain a regular sleep schedule.

Seek urgent medical help for a sudden extremely severe headache, weakness, confusion, vision loss or difficulty speaking.

When did your headache start?`;
    }

    // Cold and cough
    if (
        text.includes("cold") ||
        text.includes("cough") ||
        text.includes("sneezing")
    ) {
        return `🤧 COLD AND COUGH INFORMATION

Common symptoms may include:

• Runny nose
• Sneezing
• Sore throat
• Cough
• Mild fever

General suggestions:

• Drink enough fluids.
• Get adequate rest.
• Avoid smoke and dust.
• Wash your hands regularly.
• Cover your mouth when coughing.

Seek medical advice if symptoms worsen or persist.

Get urgent help if you have breathing difficulty or chest pain.

How many days have you experienced these symptoms?`;
    }

    // Stomach pain
    if (
        text.includes("stomach") ||
        text.includes("belly") ||
        text.includes("abdominal")
    ) {
        return `🩺 STOMACH PAIN INFORMATION

Stomach discomfort can have several possible causes.

General suggestions:

• Rest.
• Drink small amounts of water regularly.
• Avoid foods that seem to worsen discomfort.
• Monitor your symptoms.

Seek urgent medical help for severe or worsening pain, blood in vomit or stool, fainting, or persistent vomiting.

Can you tell me where the pain is and when it started?`;
    }

    // Sleep
    if (
        text.includes("sleep") ||
        text.includes("insomnia")
    ) {
        return `😴 HEALTHY SLEEP SUGGESTIONS

• Maintain a regular sleep schedule.
• Reduce screen time before bedtime.
• Keep your bedroom comfortable.
• Avoid caffeine late in the day.
• Develop a relaxing bedtime routine.

If sleep difficulties continue or affect your daily life, consult a healthcare professional.

How long have you been experiencing sleep problems?`;
    }

    // Water
    if (
        text.includes("water") ||
        text.includes("hydration")
    ) {
        return `💧 HYDRATION TIPS

• Drink fluids regularly.
• Pay attention to thirst.
• Drink more when exercising or in hot weather, as appropriate.
• Follow your doctor's fluid advice if you have a medical condition requiring fluid restrictions.

Staying hydrated supports general health.`;
    }

    // Stress
    if (
        text.includes("stress") ||
        text.includes("anxiety")
    ) {
        return `🧠 MENTAL WELLNESS SUGGESTIONS

• Try slow, comfortable breathing.
• Take short breaks.
• Talk with someone you trust.
• Maintain a regular sleep routine.
• Consider speaking with a mental health professional.

If you feel unable to stay safe, seek immediate in-person help.

Would you like to share more about how you are feeling?`;
    }

    // Default response
    return `Thank you for sharing your concern.

I can provide general healthcare information, but I cannot diagnose your condition.

Could you tell me:

1. What symptoms are you experiencing?
2. When did they start?
3. Are the symptoms getting better or worse?
4. Are you experiencing any other symptoms?

Your answers can help me provide more relevant general information.

If your symptoms are severe or rapidly worsening, seek medical attention immediately.`;
}


// Display messages in chat
function addMessage(message, type) {

    const messageElement = document.createElement("div");

    messageElement.className =
        type === "user" ? "user-message" : "bot-message";

    // Use textContent for safe text rendering
    messageElement.textContent = message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Send chatbot message
function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    if (message.length > 1200) {
        return;
    }

    // Display user's message
    addMessage(message, "user");

    userInput.value = "";

    // Typing animation
    const typing = document.createElement("div");

    typing.className = "typing";
    typing.textContent = "MediCare AI is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Generate response
    setTimeout(() => {

        typing.remove();

        const response = getHealthcareResponse(message);

        addMessage(response, "bot");

    }, 1000);
}


// Ask predefined question
function askQuestion(question) {

    userInput.value = question;

    sendMessage();
}


// Send message using Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }

});


// Clear chat
clearChat.addEventListener("click", function() {

    chatBox.innerHTML = "";

    addMessage(
        "Hello! Welcome to MediCare AI. How are you feeling today? Tell me about your symptoms and I'll share general healthcare information.",
        "bot"
    );

});
