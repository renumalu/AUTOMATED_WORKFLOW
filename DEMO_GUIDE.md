# Sentinel-X Demo Guide (Hackathon Submission)

This system is an **Autonomous AI Auditor** powered by **Gemini 3**. It monitors a target application, detects anomalies, reasons about them, and self-heals.

## 🚀 Quick Start
1. **Open Dashboard**: Go to `http://localhost:3000`
   - You should see the "SYSTEM ONLINE" badge.
   - "Current Thinking Level" should be **LEVEL 1** (Routine).

## 🧪 The "Wow" Demo Flow

### Phase 1: Routine Monitoring
1. Observe the **Terminal** (Live Neural Logs).
2. See the agent executing `Routine Check` cycles every 25 seconds.
3. **Thought Cards**: Notice green "CLEAN" cards appearing.

### Phase 2: Inject Chaos (The Problem)
1. Go to the **TARGET SYSTEM CHAOS** panel on the left.
2. Click the **Red "TRIGGER CRITICAL FAILURE" Button**.
   - This injects high latency (2000ms) and random errors into the target app.
3. **Wait** for the next cycle (max 25s).

### Phase 3: Detection & Escalation (The AI Reasoning)
1. Watch the **Thinking Level** indicator.
   - It will jump from **Level 1** -> **Level 2** -> **Level 3**.
2. **Terminal Log**: You will see red alerts: `ANOMALY DETECTED`.
3. **Thought Card**: A new card will appear with red "ANOMALY" text.
   - Hover over "PLAN" to see Gemini's reasoning (e.g., *"System integrity compromised, escalating strategy"*).

### Phase 4: Autonomic Repair (Self-Healing)
1. Once at **Level 3**, the agent will realize the failures are persistent.
2. It will trigger the **Repair Protocol**.
3. Look for a **Green Block** in the Terminal: `[AUTONOMIC REPAIR EXECUTED]`.
4. The Chaos Switch will automatically turn **OFF**.
5. The system will return to **Level 1**.

## ⚠️ Troubleshooting
- **"Rate Limit Exceeded"**: If the agent stops "Thinking", it might have hit the Gemini Free Tier limit.
  - *Fix*: Wait 60 seconds. The system has auto-backoff built-in.
- **Dashboard not updating**: Refresh the page.
