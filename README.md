The application generates a random number within a specified range (e.g., 1 to 100) using Math.random() and Math.floor().

User Input: Users input their guess through a text input field in the React Native interface.
Comparison and Feedback: The user's guess is compared to the randomly generated number. The application provides feedback to the user, indicating whether their guess is too high, too low, or correct. This feedback is typically displayed on the screen or via alerts. 
Guess Counter: The application tracks and displays the number of attempts the user takes to guess the correct number.
Game Reset: A mechanism is provided to allow the user to start a new game, generating a new random number.
React Native Implementation Details:
Components: The application would utilize various React Native components like View, Text, TextInput, Button, and potentially Alert for feedback.
State Management: React's useState hook would be crucial for managing the game's state, including the generated number, the user's current guess, the number of guesses, and any feedback messages.
Event Handling: Functions would be implemented to handle user interactions, such as submitting a guess or starting a new game.
Styling: React Native's styling capabilities would be used to create the visual layout and appearance of the game.

<img width="349" height="734" alt="Screenshot 2025-10-02 at 12 02 16 PM" src="https://github.com/user-attachments/assets/68fdaf97-6ffd-4f2a-ae6f-030047d094eb" />
<img width="349" height="734" alt="Screenshot 2025-10-02 at 12 02 29 PM" src="https://github.com/user-attachments/assets/306f8d3b-68ae-4968-9d3a-1151681196c1" />
<img width="349" height="734" alt="Screenshot 2025-10-02 at 12 02 48 PM" src="https://github.com/user-attachments/assets/98fe9a4d-81b8-4264-9e1b-d484c2c96c6c" />
<img width="349" height="734" alt="Screenshot 2025-10-02 at 12 02 59 PM" src="https://github.com/user-attachments/assets/795fd6f2-c006-4bf2-ae3b-73a7e1f6d2c2" />
