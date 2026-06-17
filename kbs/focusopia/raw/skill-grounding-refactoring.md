---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2031
focusopia_cluster_tags:
  - focusopia/cluster/skill-grounding-refactoring-2031
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/skill-grounding-refactoring-2031
---

# Skill Grounding Refactoring

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-c3cbf5876a53",
  "source_nickname": "Skill Grounding Refactoring",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:45:36.790Z",
  "batch_id": "manual-2026-06-10-2d2e55131616",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: Efficient Skill Grounding via Code Refactoring with Small Language Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Efficient Skill Grounding via Code Refactoring with Small Language Models",
  "url": "https://arxiv.org/abs/2606.07999",
  "canonical_url": "https://arxiv.org/abs/2606.07999",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Sera Choi, Wonje Choi, Saehun Chun, Daehee Lee, Jooyoung Kim, Chaeun Lee, Honguk Woo",
  "site_name": "arXiv",
  "published_at": "2026-06-06T06:33:51Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:45:36.790Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Efficient Skill Grounding via Code Refactoring with Small Language Models
Authors: Sera Choi, Wonje Choi, Saehun Chun, Daehee Lee, Jooyoung Kim, Chaeun Lee, Honguk Woo
arXiv: 2606.07999
URL: https://arxiv.org/abs/2606.07999
Abstract:
Effective skill grounding is essential for deploying reusable skills in embodie

## Metadata Text
Manual source: Efficient Skill Grounding via Code Refactoring with Small Language Models
Topic: AI agents, autonomy, and verification
Author: Sera Choi, Wonje Choi, Saehun Chun, Daehee Lee, Jooyoung Kim, Chaeun Lee, Honguk Woo
Site: arXiv

## Source Text
Title: Efficient Skill Grounding via Code Refactoring with Small Language Models
Authors: Sera Choi, Wonje Choi, Saehun Chun, Daehee Lee, Jooyoung Kim, Chaeun Lee, Honguk Woo
arXiv: 2606.07999
URL: https://arxiv.org/abs/2606.07999
Abstract:
Effective skill grounding is essential for deploying reusable skills in embodied agents, as even minor embodiment or environmental differences can render an entire skill incompatible. This challenge is particularly pronounced in embodied settings, where agents must operate in dynamic, partially observable environments without access to large language models (LLMs). In this setting, reliance on LLMs is impractical, while small language models (sLMs) remain insufficient for the effective skill grounding required for reliable long-horizon control. We present RECENT, a refactoring-centric agent framework that enables efficient skill grounding with sLMs by decoupling skill semantics from embodiment- and environment-specific execution binding. By representing skills as executable code, RECENT preserves the semantic intent encoded in a skill's control structure while grounding it by modifying only execution bindings through localized refactoring, rather than regenerating code from scratch. We evaluate RECENT across diverse skill grounding scenarios spanning multiple robot embodiments in dynamic environments, demonstrating robust long-horizon performance when deployed with an sLM. Across all scenarios, RECENT achieves the best performance among sLM-based Code-as-Policies (CaP) methods and matches the task performance of LLM-based CaP.
