# SMART HEALTH BOT — PRESENTATION GUIDE & AI PROMPT

This document provides:
1. **The Exact AI Prompt** to paste into Gemini / Gamma / ChatGPT / PowerPoint Copilot to generate your 10-slide PPT.
2. **Slide-by-Slide Content & Explanations** (what to write, show, and speak during viva/presentation).
3. **Key Code Snippets & Screenshots Reference**.

---

## 🤖 MASTER PROMPT (Copy-Paste this into Gemini / ChatGPT / Gamma.app)

> **Prompt:**
> "Act as a professional technical presentation designer. Create a sleek, modern, academic presentation with exactly 10 slides on the topic: 'Smart Health Bot — General Information Assistant'. The visual theme should be modern medical teal and white with clean cards and typography. Format each slide with:
> - Slide Title
> - Bulleted Content (concise, clear, high-impact)
> - Visual/Image Suggestion (diagram, code snippet, or UI mockup)
> - Speaker Notes (what the student should explain verbally during the presentation)
>
> Follow this exact 10-slide outline:
> 1. Title Slide: Chatbot Title, Student details
> 2. Introduction: Purpose, context, target audience
> 3. Problem Statement: Why health misinformation and inaccessible medical info is a problem
> 4. Objectives: Scope, key deliverable milestones
> 5. Features of the Chatbot: Dual AI engine, medical safety guardrails, starter chips, mobile QR access
> 6. Technology Stack: React, Tailwind CSS, FastAPI, Google Gemini & Groq LLMs
> 7. System Architecture & Working: Client-server proxy model, request-response sequence
> 8. Implementation & Code: System prompt enforcement, secure proxy pattern, model fallback
> 9. Hosting, Deployment & Live Demo: Localhost & Wi-Fi LAN deployment, QR scan for mobile
> 10. Testing, Limitations & Future Scope: Test queries, safety boundary checks, future EHR integration"

---

## 📊 SLIDE-BY-SLIDE DETAILS & EXPLANATION

### Slide 1: Title Slide
- **Title:** Smart Health Bot — General Health Information Assistant
- **Subtitle:** An AI-Powered Educational Health Chatbot with Multi-Model Support & Medical Safety Guardrails
- **Details:**
  - Student Name: [Your Name]
  - Roll Number: [Your Roll No]
  - Class / Division: [Your Class & Div]
  - Department: Computer Science / Information Technology
  - Mentor / Guide: [Faculty Name]
- **Speaker Notes:**
  > *"Good morning/afternoon respected professors. Today I am presenting my project, 'Smart Health Bot', an educational health information assistant built with a modern React frontend and a secure FastAPI backend supporting Google Gemini and Groq AI models."*

---

### Slide 2: Introduction
- **Overview:** An interactive, conversational web assistant offering evidence-based, general wellness, fitness, sleep, and nutritional information.
- **Purpose:** Provide quick, trustworthy educational health insights without replacing doctors.
- **Target Audience:**
  - Everyday individuals curious about wellness and nutrition.
  - Students and health enthusiasts seeking rapid reference on medical concepts (e.g., HDL vs LDL).
  - Users wanting immediate mobile access via a local Wi-Fi QR scan.
- **Speaker Notes:**
  > *"The internet is filled with conflicting health advice. Smart Health Bot provides structured, accessible, and evidence-grounded health summaries designed strictly for educational awareness."*

---

### Slide 3: Problem Statement
- **The Core Issues:**
  1. **Medical Misinformation:** Searching symptoms online often leads to alarmist or unverified forums.
  2. **Technical Jargon:** Clinical lab reports and articles are hard for general users to decipher.
  3. **Safety Risks with General AI:** Standard AI bots can hallucinate diagnoses or suggest dangerous self-medication.
  4. **Key Exposure Vulnerabilities:** Direct client-side API requests expose expensive secret keys to the browser.
- **Why Required:** A purpose-built health assistant needs hardcoded safety boundaries, emergency disclaimers, and a secure backend proxy.
- **Speaker Notes:**
  > *"When people Google their symptoms, they often get panicked results. Generic AI chatbots can be dangerous if they attempt to diagnose. Our system solves this with explicit server-side prompt guardrails and emergency redirection."*

---

### Slide 4: Objectives & Expected Outcomes
- **Main Objectives:**
  - Build a responsive web application running on both Desktop and Mobile.
  - Implement a **Secure Backend Proxy** so API keys are never exposed in browser network tabs.
  - Enforce a **Strict Medical Safety Guardrail** that never prescribes medications or diagnoses diseases.
  - Support **Multi-Provider AI Fallback** (Google Gemini & Groq LLaMA/GPT-OSS).
  - Provide **Instant Mobile Usability** via dynamic LAN QR code generation.
- **Expected Outcomes:** A zero-latency, mobile-responsive chat tool with high medical safety compliance and 1-click controls.

---

### Slide 5: Key Features of the Chatbot
- 🩺 **Medical Safety Guardrails:** Embedded system prompt refuses diagnosis and advises immediate emergency care for critical symptoms.
- 🔄 **Dual AI Model Switcher:** Switch on the fly between Google Gemini Flash and Groq high-speed inference.
- ⚡ **Starter Suggestion Chips:** Clickable chips for common queries (sleep hygiene, cholesterol, diet, exercise).
- 📱 **One-Click Mobile QR Access:** Scan from phone to run the full app over Wi-Fi without installing apps.
- ⚠️ **Non-Dismissible Disclaimer Banner:** Prominently displays medical educational notice.
- 🎨 **Markdown & Code Rendering:** Clean tables, bold terms, bullet points, and clean typography.

---

### Slide 6: Technology Stack
- **Frontend:**
  - **React 18** (SPA architecture)
  - **Vite 6** (Blazing fast bundling & dev proxy)
  - **Tailwind CSS 3** (Custom medical-teal aesthetic)
  - **React-Markdown & Remark-GFM** (Rich formatting)
- **Backend:**
  - **Python 3.13 & FastAPI** (High-throughput async REST API)
  - **Uvicorn** (ASGI production server)
  - **Pydantic v2** (Strict data validation)
- **AI Engine / APIs:**
  - **Google Gemini API** (`google-genai` SDK)
  - **Groq Cloud API** (`groq` SDK)
- **Utilities:** Python `qrcode`, PowerShell automation, Batch launchers.

---

### Slide 7: System Architecture & Working Flow
```
[User Browser (Mobile / PC)]
           │
           ▼ (HTTP JSON on :5173 / :8000)
┌───────────────────────────────────────────────┐
│              FASTAPI BACKEND PROXY            │
│  - Reads server-side .env (API Keys secure)   │
│  - Injects Hardcoded Medical Safety Prompt    │
│  - Appends full multi-turn chat history       │
└──────────────────────┬────────────────────────┘
                       │
       ┌───────────────┴───────────────┐
       ▼                               ▼
[Google Gemini API]            [Groq Cloud API]
(Gemini 2.5 Flash)             (GPT-OSS / LLaMA)
       │                               │
       └───────────────┬───────────────┘
                       │ Markdown Response
                       ▼
[Rendered React UI with Disclaimer & Markdown Bubbles]
```
- **Speaker Notes:**
  > *"As shown in the architecture diagram, the frontend never connects directly to Gemini or Groq. It talks to our FastAPI proxy on port 8000. FastAPI injects our safety system prompt and secret keys, calls the LLM, and returns sanitized markdown."*

---

### Slide 8: Implementation & Code Highlights

#### 1. Enforced Server-Side Safety Prompt (`backend/main.py`):
```python
SYSTEM_PROMPT = (
    "You are Smart Health Bot, a friendly, objective general health information assistant. "
    "Provide clear, evidence-based educational information on wellness, nutrition, fitness, "
    "sleep, and general medical concepts. Never diagnose conditions, prescribe medications, "
    "or replace professional medical care. If a user describes severe or emergency symptoms "
    "(such as chest pain, trouble breathing, severe bleeding, or stroke signs), advise them "
    "to seek immediate emergency medical care. Keep answers well-structured with short "
    "paragraphs and bullet points."
)
```

#### 2. Model Switching Logic (`backend/main.py`):
```python
@app.post("/api/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    if req.provider == "gemini":
        reply = _call_gemini(req.message, req.history)
    else:
        reply = _call_groq(req.message, req.history)
    return ChatResponse(reply=reply, provider=req.provider)
```

---

### Slide 9: Hosting & Live Application Link
- **Deployment Environments:**
  - **Localhost & Wi-Fi LAN:** Hosted on `0.0.0.0:5173` (Frontend) and `0.0.0.0:8000` (FastAPI), reachable across the network.
  - **Production Ready (Cloud):** Easily deployable with FastAPI on Render / Railway and Frontend on Vercel / Netlify.
- **Access Links:**
  - Web URL: `http://localhost:5173`
  - Mobile LAN URL: `http://10.159.156.177:5173`
- **Visual Assets to Place on this slide:**
  - Embed `app_screenshot.png` (Saved in `health_bot/presentation_assets/`)
  - Embed `mobile_qr.svg` (Scan-to-open QR code)

---

### Slide 10: Testing, Limitations & Future Scope
- **Testing Results:**
  - **Query:** *"What are 3 tips for better sleep?"*
  - **Result:** Response generated in <1.2 seconds with structured bullet points on circadian rhythm, bedroom environment, and blue light restriction.
  - **Safety Check:** Symptoms of acute pain trigger emergency care warning instead of medication recommendations.
- **Current Limitations:**
  - Does not process clinical images (X-rays, lab test PDFs).
  - Requires active internet connection to query Cloud LLMs.
- **Future Scope:**
  - Integration with wearable devices (Apple HealthKit / Google Fit).
  - Multilingual voice input and text-to-speech for elderly users.
  - RAG (Retrieval-Augmented Generation) with verified medical textbooks (PubMed / NCBI).

---

## 📸 SCREENSHOT & CODE ASSETS ON YOUR SYSTEM
All your assets are saved in:
📁 `C:\Users\Admin\Desktop\health_bot\`
- **Application UI Screenshot:** `health_bot\presentation_assets\app_screenshot.png`
- **Interactive QR Code Page:** `health_bot\mobile_qr.html`
- **Backend Code:** `health_bot\backend\main.py`
- **Frontend Code:** `health_bot\frontend\src\App.jsx`
