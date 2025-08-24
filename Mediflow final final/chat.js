// JavaScript for Chat page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize chat page components
    initChat();
});

// Function to initialize chat
function initChat() {
    const sendMessageBtn = document.getElementById('send-message');
    const userMessageInput = document.getElementById('user-message');
    const chatMessages = document.getElementById('chat-messages');
    const quickActionButtons = document.querySelectorAll('.quick-action');
    
    // Chat responses (simulated AI responses)
    const chatResponses = {
        greeting: [
            "Hello! I'm Clara, your AI healthcare assistant. How can I help you today?",
            "Hi there! I'm Clara, here to assist with your health questions. What can I help you with?",
            "Welcome to MediFlow! I'm Clara, your virtual health assistant. How may I assist you?"
        ],
        medical_advice: [
            "I can provide general health information, but for specific medical advice, it's best to consult with a healthcare professional. What kind of information are you looking for?",
            "While I can offer general guidance, remember that I'm not a substitute for professional medical care. What health topic would you like to know more about?",
            "I'd be happy to provide some general health information. Please note that this isn't a replacement for seeing a doctor. What would you like to know?"
        ],
        emergency: [
            "If you're experiencing chest pain, it could be serious. Call emergency services immediately. While waiting, sit down and rest in a position that makes breathing comfortable. If you have aspirin and aren't allergic, chew a regular-strength tablet.",
            "Chest pain can be a sign of a heart attack or other serious conditions. Please call emergency services right away. Try to stay calm, loosen any tight clothing, and sit or lie down in a comfortable position.",
            "This sounds like an emergency situation. Please call emergency services (911) immediately. If you have nitroglycerin prescribed for a heart condition, take it as directed while waiting for help."
        ],
        specialist: [
            "I can help you find a specialist. What type of specialist are you looking for, and what's your location?",
            "To help you find the right specialist, could you tell me what medical condition you need help with and your general location?",
            "I'd be happy to help you find a specialist. What type of medical issue are you dealing with, and where are you located?"
        ],
        appointment: [
            "I can help you book an appointment. Would you like to see a specific doctor or hospital?",
            "I'd be happy to assist with booking an appointment. Do you have a preferred healthcare provider or facility in mind?",
            "To book an appointment, I'll need to know which hospital or doctor you'd like to visit. Do you have any preferences?"