# OpenClaw Workspace

Workspace configuration and memory files for OpenClaw AI Assistant (T).

## 📁 Structure

- **AGENTS.md** - Agent behavior guidelines and memory management
- **SOUL.md** - Personality, core values, and communication style
- **MEMORY.md** - Long-term memory storage (main session only)
- **TOOLS.md** - Model strategy and tool preferences
- **USER.md** - User information
- **IDENTITY.md** - Agent identity (name, emoji, avatar)
- **HEARTBEAT.md** - Periodic task checklist
- **BOOTSTRAP.md** - First-run initialization script
- **memory/** - Daily memory files (YYYY-MM-DD.md)
- **antigravity-sync.js** - Script to sync Antigravity Manager models to OpenClaw

## 🔧 Setup

1. Clone this repo to `/root/.openclaw/workspace/`
2. OpenClaw will automatically load these files on startup
3. Agent will read SOUL.md, MEMORY.md, and daily memory files each session

## 🚀 Key Features

- **Model Strategy:** Gemini 3 Pro (default), Claude Sonnet 4.5 (coding), Antigravity Manager proxy (14 models)
- **GitHub:** Configured with token `bong300v-png`
- **Infrastructure:** VPS 45.76.155.229, Antigravity Manager v4.1.15

## 📝 Memory System

- **MEMORY.md:** Long-term curated memory (main session only)
- **memory/YYYY-MM-DD.md:** Daily raw logs
- Agent automatically reads recent memory files on startup

## 🔐 Security

Sensitive files (.env, *.key, *token*) are gitignored.

---

**Owner:** M (@junssj)  
**Agent:** T (OpenClaw AI Assistant)  
**Last Updated:** 2026-02-12
