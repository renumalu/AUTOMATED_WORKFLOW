# 🛡️ Sentinel-X: The Autonomous AI Auditor
### Hackathon Pitch & Showcase Guide

## 1. The Elevator Pitch
"Modern distributed systems are fragile. When they break, human engineers have to wake up, investigate, and fix them. **Sentinel-X** is an Autonomous AI Agent powered by **Gemini 3** that never sleeps. It doesn't just monitor metrics; it **reasons** about system health, **escalates** its own investigation depth when things look suspicious, and **autonomously repairs** the system when critical failures are confirmed. It's not a dashboard; it's an artificial Site Reliability Engineer (SRE)."

---

## 2. Key Features (What you built)
*   **🧠 Gemini 3 "Brain" Core**: Uses Google's Gemini 3 Flash Preview for all cognitive tasks—Planning, Verification, and Strategic Decision making. It's not just summarizing logs; it's *controlling* the software.
*   **🔄 The Autonomy Loop**: A continuous, self-governing cycle running every 25 seconds:
    1.  **Plan**: Analyzes context & memory to decide *what* to check.
    2.  **Execute**: Uses tools to probe the target system.
    3.  **Verify**: AI analyzes the raw JSON data to distinguish "noise" from "signals".
    4.  **Learn/Repair**: Updates long-term memory and triggers self-healing if needed.
*   **📈 Adaptive "Thinking Levels"**:
    *   **Level 1 (Routine)**: Low-cost, passive monitoring.
    *   **Level 2 (Investigation)**: Anomalies detected, AI increases scrutiny.
    *   **Level 3 (Critical)**: Full strategy revision and active intervention enabled.
*   **❤️ Autonomic Self-Healing**: The agent has write-access tools. If it confirms the system is broken (via Chaos detection), it autonomously executes a `heal_system()` tool to reset configurations and restore service.
*   **💾 Contextual Memory**: The agent remembers past failures. If it sees an error now, it recalls, *"I saw this 2 minutes ago,"* allowing for smarter, context-aware decisions rather than stateless alerting.
*   **🕹️ Chaos Engineering Panel**: A built-in "Simulator" that lets you break the app (inject latency/errors) to prove the AI's detection capabilities live.

---

## 3. How It Works (The Workflow)
1.  **The Trigger**: A scheduler wakes the agent up every 25 seconds.
2.  **Context Retrieval**: The agent fetches the last 5 memory entries (e.g., "Last cycle was clean").
3.  **Gemini Planning**: We send a prompt to Gemini: *"You are an SRE. Current level is 1. Memory says system is stable. What is your plan?"*
    *   *Gemini decides*: "Keep at Level 1, check /products endpoint."
4.  **Execution**: Python code executes `GET /products`.
5.  **Gemini Verification**: We feed the result (e.g., `Status 500`) to Gemini.
    *   *Gemini analyzes*: "This is an anomaly. Confidence 95%."
6.  **State Change**: The System escalates to **Thinking Level 2**.
7.  **Next Cycle**: The next plan sees "Current Level 2" and decides: "Escalate to Level 3 and authorize Repair."

---

## 4. The Demo Script (For Judges)
**Step 1: The Baseline (Status Quo)**
*   "Here is Sentinel-X monitoring our E-commerce API. It's at **Thinking Level 1**. The 'Neural Logs' show it's just doing routine health checks. Everything is green."

**Step 2: The Attack (Chaos)**
*   "Now, let's simulate a production outage. I'm using the **Chaos Panel** to inject 2000ms latency and random 500 errors." (Click *Trigger Critical Failure*).

**Step 3: The Reaction (Intelligence)**
*   "Watch the dashboard. The Agent detects the latency. It doesn't just alert; it **reasons**. It escalates to **Level 2** (Investigation)."
*   (Wait 25s) "The failure persists. The Agent realizes this isn't a glitch; it's a structural failure. It escalates to **Level 3**."

**Step 4: The Resolution (Autonomy)**
*   "At Level 3, the Agent is authorized to act. Look at the terminal—**[AUTONOMIC REPAIR EXECUTED]**. It identified the chaos configuration as the root cause and disabled it."
*   "The system is now back online, and the Agent de-escalates itself back to Level 1. Zero human intervention required."

---

## 5. Why This Wins
*   **True Agentic Behavior**: It's not a chatbot. It uses tools and affects the real world.
*   **Self-Correction**: It demonstrates the "Verify -> Learn" loop explicitly.
*   **Gemini 3 Native**: It relies entirely on the advanced reasoning of the latest model to handle ambiguity (distinguishing between a slow network and a broken server).
