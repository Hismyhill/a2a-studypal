# StudyPal A2A Agent

This project is an A2A (Agent-to-Agent) agent that acts as a study pal. It can explain topics, provide study resources, and conduct quizzes.

## Installation

1.  Clone the repository.
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root of the project and add your Gemini API key:
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```

## Running the Application

To start the server, run:

```bash
npm start
```

To start the server in development mode (with automatic restarts on file changes), run:

```bash
npm run dev
```

The server will start on port 3000.

## Endpoints

### `POST /a2a/agent/studyPal`

This is the main endpoint for interacting with the StudyPal agent. It accepts a JSON-RPC 2.0 request with the following format:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "explain_topic",
  "params": {
    "message": {
      "parts": [
        {
          "text": "What is photosynthesis?"
        }
      ]
    }
  }
}
```

The agent will respond with an explanation of the topic, study resources, and a prompt to take a quiz.
