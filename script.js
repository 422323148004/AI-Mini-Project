function askAI() {
    const question = document.getElementById("question").value.trim();
    const answer = document.getElementById("answer");

    // Check if the user entered a question
    if (question === "") {
        answer.innerHTML = "⚠️ Please enter a question first.";
        return;
    }

    // Show loading message
    answer.innerHTML = "🤖 Thinking...";

    // Demo AI response
    setTimeout(() => {
        answer.innerHTML = `
            <strong>🤖 AI Response:</strong><br><br>

            You asked:<br>
            "${question}"<br><br>

            <strong>Explanation:</strong><br>
            This is a demo AI Study Assistant. 
            Your question has been received successfully.
            To generate real AI answers, connect this project
            to an AI API such as Gemini or OpenAI.
        `;
    }, 1000);
}
