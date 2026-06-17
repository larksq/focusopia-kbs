---
source_original_title: "Show HN: AI agent forgets user preferences every session. This fixes it"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "show-hn-ai-agent-dd301efd"
source_nickname: "Show HN AI Agent"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1827
focusopia_cluster_tags:
  - focusopia/cluster/show-hn-ai-agent-1827
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/show-hn-ai-agent-1827
---

# Show HN AI Agent

## Source Metadata
```json
{
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 9,
  "title": "Show HN: AI agent forgets user preferences every session. This fixes it",
  "url": "https://www.pref0.com/",
  "canonical_url": "https://www.pref0.com",
  "source_family": "JSON",
  "source_provider": "hn-algolia",
  "source_query": "\"ai agents\" \"memory layers\"",
  "source_parser_type": "hn-algolia-json",
  "author": "fliellerjulian",
  "site_name": "pref0.com",
  "published_at": "2026-02-07T23:29:31Z",
  "updated_at": "2026-02-07T23:29:31Z",
  "observed_at": "2026-05-07T02:19:14.795Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-02-07T23:29:31.000Z",
    "previousUpdatedAt": "2026-02-07T23:29:31.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 6
  }
}
```

## Excerpt
Collected for topic: AI agents, autonomy, and verification. Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful. I build AI agents for work and kept hitting the same issue: a user corrects the agent…

## Metadata Text
Show HN: AI agent forgets user preferences every session. This fixes it I build AI agents for work and kept hitting the same issue: a user corrects the agent, the session ends, and the correction is gone. Next session, same correction. I tracked it across our users and the average preference gets re-corrected 4+ times before people just give up.
Existing solutions don&#x27;t really solve this. Memory layers store raw conversation logs. RAG retrieves documents. Neither extracts what the user actually wants as a structured, persistent preference.
So I built pref0. It does one thing: extracts structured preferences from user corrections and compounds confidence across sessions.
How it works in practice. Say you&#x27;re building a customer support agent: Session 1: User says &quot;always escalate billing issues to a human, don&#x27;t try to resolve them.&quot; 
pref0 extracts billing_issues: escalate_to_human, confidence 0.55. Session 4: User flags a billing ticket the agent tried to auto-resolve. pref0 reinforces the preference. Confidence hits 0.85. Session 7: A billing issue comes in. The agent routes it to a human without being told. No correction needed. Now multiply that across hundreds of users. Each one teaching your agent slightly different things. pref0 maintains a structured profile per user (or team, or org) that your agent reads before every response. The API is intentionally minimal. Two endpoints:
POST &#x2F;track: send conversation history after a session. pref0 extracts preferences automatically.
GET &#x2F;profiles&#x2F;{user_id}: fetch learned preferences before the agent responds. A few design decisions:
&gt; Explicit corrections (&quot;don&#x27;t do X&quot;) score higher than implied preferences. Stronger signal.
&gt; Preferences are hierarchical: user &gt; team &gt; org. New team members inherit org conventions on day one.
&gt; Confidence decays over time so stale preferences don&#x27;t stick forever. This isn&#x27;t a replacement for memory. Memory stores what happened. pref0 learns what the user wants. You can run both side by side. Works with LangChain, CrewAI, Vercel AI SDK, or raw API calls. Free tier available -&gt; https:&#x2F;&#x2F;pref0.com&#x2F;docs Would love feedback on the approach, especially from anyone building agents with repeat users. Author: fliellerjulian. HN points: 6. HN comments: 0. Collected for the Focusopia topic "AI agents, autonomy, and verification". Collector provider: hn-algolia. Observed host: pref0.com. Matched query terms: "ai agents" "memory layers". Topic summary: Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful.

## Source Text
Show HN: AI agent forgets user preferences every session. This fixes it I build AI agents for work and kept hitting the same issue: a user corrects the agent, the session ends, and the correction is gone. Next session, same correction. I tracked it across our users and the average preference gets re-corrected 4+ times before people just give up.
Existing solutions don&#x27;t really solve this. Memory layers store raw conversation logs. RAG retrieves documents. Neither extracts what the user actually wants as a structured, persistent preference.
So I built pref0. It does one thing: extracts structured preferences from user corrections and compounds confidence across sessions.
How it works in practice. Say you&#x27;re building a customer support agent: Session 1: User says &quot;always escalate billing issues to a human, don&#x27;t try to resolve them.&quot; 
pref0 extracts billing_issues: escalate_to_human, confidence 0.55. Session 4: User flags a billing ticket the agent tried to auto-resolve. pref0 reinforces the preference. Confidence hits 0.85. Session 7: A billing issue comes in. The agent routes it to a human without being told. No correction needed. Now multiply that across hundreds of users. Each one teaching your agent slightly different things. pref0 maintains a structured profile per user (or team, or org) that your agent reads before every response. The API is intentionally minimal. Two endpoints:
POST &#x2F;track: send conversation history after a session. pref0 extracts preferences automatically.
GET &#x2F;profiles&#x2F;{user_id}: fetch learned preferences before the agent responds. A few design decisions:
&gt; Explicit corrections (&quot;don&#x27;t do X&quot;) score higher than implied preferences. Stronger signal.
&gt; Preferences are hierarchical: user &gt; team &gt; org. New team members inherit org conventions on day one.
&gt; Confidence decays over time so stale preferences don&#x27;t stick forever. This isn&#x27;t a replacement for memory. Memory stores what happened. pref0 learns what the user wants. You can run both side by side. Works with LangChain, CrewAI, Vercel AI SDK, or raw API calls. Free tier available -&gt; https:&#x2F;&#x2F;pref0.com&#x2F;docs Would love feedback on the approach, especially from anyone building agents with repeat users. Author: fliellerjulian. HN points: 6. HN comments: 0. Collected for the Focusopia topic "AI agents, autonomy, and verification". Collector provider: hn-algolia. Observed host: pref0.com. Matched query terms: "ai agents" "memory layers". Topic summary: Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful.
