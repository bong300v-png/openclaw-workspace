# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## Model Strategy

**Mặc định:** `google/gemini-3-pro-preview` (Gemini 3 Pro)  
**Coding tasks:** Spawn sub-agent với `google-antigravity/claude-sonnet-4-5`  
**Khi hết quota:** Đổi thủ công sang `openrouter/auto`

### Khi nào dùng model nào:

- **Chat thường, Q&A, tìm kiếm:** Gemini 3 Pro (mặc định)
- **Code review, refactor, build features:** Claude Sonnet 4.5 (spawn sub-agent hoặc `/model`)
- **Hết quota cả 2:** OpenRouter auto (tự động fallback)

### Commands:
```bash
# Đổi model session hiện tại
/model gemini              # → Gemini 3 Pro
/model openrouter          # → OpenRouter auto

# Spawn coding sub-agent với Claude 4.5
sessions_spawn(
  task="Build a REST API for todos",
  agentId="coding",
  model="google-antigravity/claude-sonnet-4-5"
)
```

---

_Cập nhật khi có thay đổi về setup hoặc preferences._
