# Guess Quest: The Number Nibbling Adventure

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/joewashb1/generated-app-20250930-192941)

Guess Quest is a visually delightful and interactive number guessing game designed with a 'Kid Playful' aesthetic. The application challenges the player to guess a secret number between 1 and 100 within a limited number of attempts. The core of the application is a single, vibrant game view featuring a cheerful, animated character that reacts to the player's guesses. Feedback is instant and encouraging, indicating whether the guess is too high, too low, or correct. Upon winning, the screen celebrates with a burst of confetti. The game state, including the secret number, attempts, guess history, and feedback, is managed centrally using a Zustand store for a clean and scalable architecture.

## Key Features

-   **Engaging Gameplay**: Guess a secret number between 1 and 100.
-   **Limited Attempts**: A fun challenge to guess the number before you run out of tries.
-   **Interactive Feedback**: An animated character and clear messages (e.g., 'Too High!', 'Too Low!') guide you.
-   **Win Celebration**: A burst of confetti rewards correct guesses.
-   **Clean State Management**: Uses Zustand for a predictable and maintainable state.
-   **Playful Design**: A cheerful, kid-friendly UI with smooth animations.
-   **Fully Responsive**: Looks and plays great on any device, from mobile phones to desktops.

## Technology Stack

-   **Frontend**: React, Vite
-   **Styling**: Tailwind CSS
-   **UI Components**: shadcn/ui
-   **State Management**: Zustand
-   **Animation**: Framer Motion
-   **Icons**: Lucide React
-   **Deployment**: Cloudflare Workers

## Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

You need to have [Bun](https://bun.sh/) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd guess-quest
    ```
3.  **Install dependencies:**
    ```sh
    bun install
    ```

## Development

To run the application in a local development environment, use the following command. This will start a development server, typically on `http://localhost:3000`.

```sh
bun run dev
```

The application will automatically reload if you make any changes to the source files.

## Linting

To check the code for any linting issues, run:

```sh
bun run lint
```

## Deployment

This project is configured for easy deployment to Cloudflare Pages.

1.  **Build the application:**
    ```sh
    bun run build
    ```
2.  **Deploy to Cloudflare:**
    Make sure you have the Wrangler CLI installed and configured. Then, run the deploy command:
    ```sh
    bun run deploy
    ```

Alternatively, you can deploy directly from your GitHub repository.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/joewashb1/generated-app-20250930-192941)