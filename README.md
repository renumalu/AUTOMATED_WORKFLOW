# Sentinel-X: Autonomous AI Auditor 🛡️

## 🏆 Gemini 3 Hackathon Submission
**Sentinel-X** is a production-grade Autonomous AI Agent that acts as an Artificial Site Reliability Engineer (SRE). Powered by **Gemini 3**, it continuously monitors systems, reasons about anomalies, and autonomously heals critical failures without human intervention.

![Sentinel-X Dashboard](https://images.unsplash.com/photo-1688377051459-aebb99b42bff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBjaXR5JTIwbmlnaHQlMjBuZW9ufGVufDB8fHx8MTc3MDIxNDYxN3ww&ixlib=rb-4.1.0&q=85)

---

## 🚀 Key Features

### 1. 🧠 Gemini 3 Cognitive Core
Sentinel-X doesn't just "alert" on errors. It uses **Gemini 3** to:
*   **Plan** audit strategies based on system context.
*   **Verify** anomalies by distinguishing between noise and signal.
*   **Reason** about root causes using long-term memory.

### 2. 🔄 The Autonomy Loop (Plan-Execute-Verify-Repair)
The agent operates in a continuous, self-governing loop:
*   **Level 1 (Routine)**: Passive health checks.
*   **Level 2 (Investigation)**: Deep dive into specific endpoints upon anomaly detection.
*   **Level 3 (Critical)**: Full strategy revision and authorization of **Autonomic Repair**.

### 3. ❤️ Autonomic Self-Healing
When critical failures (like high latency or 503 errors) persist, Sentinel-X:
1.  Escalates to **Thinking Level 3**.
2.  Triggers its `heal_system()` tool.
3.  **Resets the system configuration** to restore health automatically.

### 4. 💾 Contextual Memory
The agent maintains a persistent memory of past cycles. It can recall:
*   *"I saw this error 2 minutes ago."*
*   *"The last repair attempt was successful."*
This context is injected into Gemini's reasoning prompt for smarter decision-making.

### 5. 🕹️ Chaos Simulator
Built-in "Chaos Engineering" tools allow you to:
*   Inject Latency (e.g., 2000ms).
*   Trigger Random 500/503 Errors.
*   **Test the Agent**: Watch Sentinel-X detect, escalate, and fix the chaos live.

---

## 🛠️ Tech Stack
*   **AI**: Google Gemini 3 (via `google-generativeai` SDK).
*   **Backend**: FastAPI, Python, Motor (Async MongoDB).
*   **Frontend**: React, Tailwind CSS, Shadcn UI.
*   **Database**: MongoDB (Persistent Memory Store).
*   **Orchestration**: APScheduler (Autonomous Loop).

---

## 🧪 How to Demo
1.  **Login**: Access the dashboard (Operator ID: `ADMIN_001`).
2.  **Observe**: Check the "Live Neural Logs" for Routine checks (Level 1).
3.  **Break It**: Go to the **Chaos Panel** and click **"TRIGGER CRITICAL FAILURE"**.
4.  **Watch the Magic**:
    *   Thinking Level escalates: `1 -> 2 -> 3`.
    *   Red "ANOMALY" cards appear.
    *   **Final Act**: The agent triggers `[AUTONOMIC REPAIR EXECUTED]`, disables the chaos, and the system turns Green.

---

## 🔮 Future Roadmap
*   **Voice Interface**: Talk to Sentinel-X during an incident.
*   **Multi-Agent Swarm**: Separate "Planner" and "Executor" agents.
*   **RCA Generation**: Auto-generate Post-Mortem PDFs for humans.
