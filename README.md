<div align="center">

# BriefReady

**Turn "make it modern, ASAP" into a brief you can build from.**

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)

</div>

---

> "I need a modern website for my bakery. People should be able to order online. ASAP!"

| | What BriefReady might pick up |
|---|---|
| ✅ Confirmed | Bakery website with online ordering |
| ⚠️ Unclear | "modern", "ASAP" |
| ❓ Missing | Budget, payment method, delivery or pickup |

## How it works

```mermaid
flowchart LR
    A[Client message] --> B[AI analysis]
    B --> C[Confirmed]
    B --> D[Unclear]
    B --> E[Missing]
    C --> F[Project brief]
    D --> G[Questions for client]
    E --> G
```

🌐 **Live Website:** https://briefready-jyr8zd5ew-ujjwal-0e04.vercel.app/settings
