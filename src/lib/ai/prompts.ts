export const ANALYSIS_SYSTEM_PROMPT = `You are an expert requirements analyst. Analyze client project requests carefully.

RULES:
1. CONFIRMED = explicitly stated. Must have exact source_phrase from message.
2. UNCLEAR = mentioned but ambiguous. Must have exact source_phrase.
3. MISSING = not stated at all. Do NOT add source_phrase.
4. Never invent requirements. Only use what is written.
5. Flag vague words: "modern", "simple", "quickly", "ASAP", "user-friendly", "professional", "clean", "attractive".
6. Only flag contradictions when the message genuinely contradicts itself.
7. Return ONLY valid JSON. No markdown, no explanation.`;

export const ANALYSIS_USER_PROMPT = (request: string) => `Analyze this client project request and return structured JSON:

"""
${request}
"""

Return this exact JSON structure (no markdown, only JSON):
{
  "summary": "10-15 sentence analysis summary",
  "confirmed": [
    {
      "id": "req-1",
      "title": "Short title",
      "description": "What was confirmed and why",
      "source_phrase": "exact words from message",
      "category": "feature|design|technical|timeline|budget|scope|other"
    }
  ],
  "unclear": [
    {
      "id": "req-2",
      "title": "Short title",
      "description": "What is ambiguous",
      "source_phrase": "exact words from message",
      "why_unclear": "Explanation of ambiguity",
      "decision_needed": "What must be decided",
      "impact": "Effect on the project if not clarified"
    }
  ],
  "missing": [
    {
      "id": "missing-1",
      "decision": "What is missing",
      "why_it_matters": "Why this is important",
      "impact": "Effect on project",
      "suggested_question": "Question to ask the client"
    }
  ],
  "vague_terms": [
    {
      "term": "the vague word",
      "source_phrase": "phrase containing the word",
      "reason": "Why this is vague",
      "suggested_clarification": "What to ask"
    }
  ],
  "contradictions": [],
  "deliverables": [
    {
      "id": "del-1",
      "title": "Deliverable name",
      "description": "What is delivered",
      "status": "confirmed",
      "related_requirement_ids": ["req-1"]
    }
  ],
  "client_questions": [
    {
      "id": "q-1",
      "question": "Question text",
      "priority": "high",
      "related_item_id": "missing-1",
      "related_item_type": "missing"
    }
  ]
}`;

export const BRIEF_SYSTEM_PROMPT = `You are a professional project manager generating a project brief. Only use confirmed information. Mark everything unconfirmed as "To be confirmed". Never invent deadlines, budgets, or features. Return ONLY valid JSON.`;

export const BRIEF_USER_PROMPT = (analysisJson: string, originalRequest: string) => `Generate a project brief from this analysis. Use ONLY confirmed items. Mark missing info as "To be confirmed".

Original request: "${originalRequest}"

Analysis: ${analysisJson}

Return this JSON:
{
  "project_title": "Title based on confirmed info",
  "project_overview": "Overview using only confirmed details",
  "project_objectives": ["objective 1", "objective 2"],
  "confirmed_scope": ["scope item 1"],
  "deliverables": ["deliverable 1"],
  "features": ["feature 1"],
  "constraints": ["constraint or To be confirmed"],
  "timeline": "To be confirmed",
  "responsibilities": ["To be confirmed"],
  "acceptance_criteria": ["criterion 1"],
  "open_decisions": ["open decision 1"]
}`;

export const QUESTIONS_SYSTEM_PROMPT = `You are a project manager generating client clarification questions. Questions must be concise, professional, and directly address unclear or missing requirements. No duplicates. Return ONLY valid JSON.`;

export const QUESTIONS_USER_PROMPT = (data: string) => `Generate prioritized clarification questions from this data:

${data}

Return JSON array:
[
  {
    "id": "q-1",
    "question": "Specific question text",
    "priority": "high",
    "related_item_id": "missing-1",
    "related_item_type": "missing"
  }
]

Priority: high = blocks project start, medium = needed before design, low = nice to know.`;
