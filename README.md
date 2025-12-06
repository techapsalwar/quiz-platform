# Nexus Quiz: The Next-Generation Quizzing Platform

![Project Banner](https://placehold.co/1200x400/7c3aed/ffffff?text=Nexus+Quiz&font=lato)

[![Build Status](https://img.shields.io/azure-devops/build/your-org/your-project/your-pipeline-id?label=Build&logo=azuredevops)](https://dev.azure.com/your-org/your-project/_build)
[![Code Coverage](https://img.shields.io/codecov/c/github/your-repo/nexus-quiz?logo=codecov)](https://codecov.io/gh/your-repo/nexus-quiz)
[![Laravel Version](https://img.shields.io/badge/Laravel-12.x-FF2D20?logo=laravel)](https://laravel.com)
[![React Version](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

---

## Table of Contents

1.  [**Project Vision**](#-project-vision)
2.  [**Core Features**](#-core-features)
    -   [For Schools & Teachers](#for-schools--teachers)
    -   [For Students](#for-students)
    -   [For Companies & Recruiters](#for-companies--recruiters)
    -   [For Competition Organizers](#for-competition-organizers)
3.  [**Technology Stack**](#-technology-stack)
4.  [**Architecture Overview**](#-architecture-overview)
5.  [**Getting Started: Local Development Setup**](#-getting-started-local-development-setup)
6.  [**Running Tests**](#-running-tests)
7.  [**Coding Standards & Practices**](#-coding-standards--practices)
8.  [**Deployment Pipeline**](#-deployment-pipeline)
9.  [**Project Roadmap**](#-project-roadmap)
10. [**Contributing**](#-contributing)

---

## 🚀 Project Vision

Nexus Quiz is an ambitious project to build a market-leading, AI-powered quizzing platform that surpasses existing solutions like Kahoot, Quizizz, and others. Our vision is to create a single, unified platform that serves the distinct needs of four key audiences: K-12 education, independent student learners, hiring/training, and organizers of competitive quiz events.

Our core differentiator is the deep integration of Artificial Intelligence to create a system that doesn't just *test* knowledge, but actively *teaches* and *personalizes* the learning journey.

---

## ✨ Core Features

### For Schools & Teachers
-   **AI-Powered Quiz Generation:** Automatically create quizzes from text, documents, or web URLs.
-   **Diverse Question Types:** Multiple Choice, True/False, Fill-in-the-Blanks, Matching, and more.
-   **Live & Asynchronous Quizzing:** Host real-time "game show" style quizzes or assign them as homework.
-   **Advanced Analytics:** Get deep insights into student and class performance, identifying knowledge gaps at a glance.
-   **LMS Integration:** Seamlessly connect with Google Classroom.

### For Students
-   **AI-Powered Personalized Learning:** An adaptive engine that adjusts question difficulty in real-time.
-   **Intelligent Explanatory Feedback:** AI-generated explanations for incorrect answers to turn mistakes into learning moments, with the ability to provide additional resources for further study to master the concept.
-   **Gamified Practice Modes:** Engage with content through points, badges, leaderboards, and streaks.
-   **Personalized Study Plans:** AI-generated recommendations for topics to review and resources to use.
-   **Spaced Repetition:** Automated follow-up quizzes to maximize long-term knowledge retention.

### For Companies & Recruiters
-   **Pre-Employment Skill Assessment:** Create and assign suitability tests to evaluate candidates.
-   **Secure Testing Environment:** Features like full-screen enforcement and basic webcam proctoring.
-   **In-depth Candidate Reports:** Go beyond a simple score with detailed analytics on a candidate's abilities.
-   **Custom Branding:** Apply company logos and color schemes to assessment quizzes.
-   **Employee Training & Onboarding:** Use the platform to create engaging and trackable training modules.

### For Competition Organizers
-   **High-Scalability Event Mode:** Architecture designed to handle thousands of concurrent participants.
-   **Team-Based Play:** Functionality for organizing multi-member team competitions.
-   **Live Public Leaderboards:** Display real-time rankings for audience engagement.
-   **Secure & Fair Play:** Robust features to ensure the integrity of high-stakes competitions.

---

## 💻 Technology Stack

This project is built on a modern, scalable, and maintainable technology stack.

| Category              | Technology                                   | Why?                                                                      |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| **Backend Framework** | **Laravel 12**                               | Robust ecosystem, excellent developer experience, and long-term support.    |
| **Frontend Framework**| **React 18 (via Inertia.js)**                | For building a highly interactive, single-page application experience.      |
| **Database**          | **Azure Database for MySQL/PostgreSQL**      | Managed, scalable, and reliable relational database service.              |
| **Styling**           | **Tailwind CSS**                             | A utility-first CSS framework for rapid UI development.                     |
| **UI Components**     | **shadcn/ui**                                | Beautiful, accessible, and unstyled components for our design system.       |
| **Local Environment** | **Laravel Sail (Docker)**                    | Guarantees a consistent and isolated development environment for all team members. |
| **Cloud Provider**    | **Microsoft Azure**                          | For its powerful suite of services, scalability, and integrated AI capabilities. |
| **Real-time Events**  | **Azure Web PubSub / Redis / Laravel Reverb (https://github.com/laravel/reverb) **                 | To power live leaderboards and real-time quiz interactions.               |
| **AI/ML Services**    | **Azure OpenAI Service & Azure Machine Learning** | For generative AI tasks and building custom adaptive learning models.   |
| **CI/CD**             | **Azure DevOps / GitHub Actions**            | To automate testing and deployment, ensuring code quality and rapid releases. |

---

## 🏗️ Architecture Overview

The platform is designed as a **server-driven single-page application (SPA)**.
-   **Laravel** serves as the monolithic backend, handling all business logic, database interactions, user authentication, and serving as an "AI Orchestrator."
-   **React** renders the entire frontend. We use **Inertia.js** as the "glue" that allows us to build this SPA without the complexity of managing a separate API and client-side routing. Laravel controllers return JSON payloads with page components and data, which Inertia then uses to render the appropriate React components.
-   **Microsoft Azure** provides the entire infrastructure. The Laravel application is hosted on **Azure App Service**. All AI-intensive tasks (like generating questions or feedback) are offloaded via API calls to dedicated services like **Azure OpenAI**, keeping the core application responsive.

---

## 🚀 Getting Started: Local Development Setup

Follow these steps to get a local instance of Nexus Quiz running on your machine.

### Prerequisites
1.  **Git:** For version control.
2.  **Docker Desktop:** Laravel Sail runs on Docker. Ensure it is installed and running.
3.  **Composer:** For managing PHP dependencies.
4.  **Node.js & NPM:** For managing frontend dependencies.

### Installation Steps
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/nexus-quiz.git
    cd nexus-quiz
    ```

2.  **Install PHP dependencies:**
    ```bash
    composer install
    ```

3.  **Create your environment file:**
    ```bash
    cp .env.example .env
    ```
    *Update the `.env` file with your local configuration if necessary (by default, Sail will handle the database connection).*

4.  **Generate an application key:**
    ```bash
    php artisan key:generate
    ```

5.  **Start the Sail containers:**
    *This is the main command. It will build and run the Docker containers for the web server, database, Redis, etc. The first run will take a few minutes.*
    ```bash
    ./vendor/bin/sail up -d
    ```
    *The `-d` flag runs the containers in detached mode.*

6.  **Install Frontend dependencies:**
    ```bash
    ./vendor/bin/sail npm install
    ```

7.  **Run database migrations:**
    *This command creates the necessary tables in your local database.*
    ```bash
    ./vendor/bin/sail artisan migrate --seed
    ```
    *The `--seed` flag will populate the database with initial dummy data.*

8.  **Compile frontend assets:**
    ```bash
    ./vendor/bin/sail npm run dev
    ```

🎉 **You're all set!** The application should now be available at [http://localhost](http://localhost).

---

## ✅ Running Tests

We use PHPUnit and Pest for backend testing. To run the full test suite:
```bash
./vendor/bin/sail test