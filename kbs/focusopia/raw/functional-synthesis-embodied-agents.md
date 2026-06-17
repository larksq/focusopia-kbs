---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2273
focusopia_cluster_tags:
  - focusopia/cluster/functional-synthesis-embodied-agents-2273
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/functional-synthesis-embodied-agents-2273
---

# Functional Synthesis Embodied Agents

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-6dfafe2129ce",
  "source_nickname": "Functional Synthesis Embodied Agents",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:30:33.545Z",
  "batch_id": "manual-2026-06-15-343895e69167",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents",
  "url": "https://arxiv.org/abs/2606.13097",
  "canonical_url": "https://arxiv.org/abs/2606.13097",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Saehun Chun, Wonje Choi, Sera Choi, Sanghyun Ahn, Honguk Woo",
  "site_name": "arXiv",
  "published_at": "2026-06-11T09:25:27Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:30:33.545Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents
Authors: Saehun Chun, Wonje Choi, Sera Choi, Sanghyun Ahn, Honguk Woo
arXiv: 2606.13097
URL: https://arxiv.org/abs/2606.13097

Abstract:
Code-writing large language models (CodeLLMs) generate executable code policies for embodi

## Metadata Text
Manual source: Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents
Topic: Robot VLA, simulations, and physical general intelligence
Author: Saehun Chun, Wonje Choi, Sera Choi, Sanghyun Ahn, Honguk Woo
Site: arXiv

## Source Text
Title: Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents
Authors: Saehun Chun, Wonje Choi, Sera Choi, Sanghyun Ahn, Honguk Woo
arXiv: 2606.13097
URL: https://arxiv.org/abs/2606.13097

Abstract:
Code-writing large language models (CodeLLMs) generate executable code policies for embodied agents by translating natural language goals and environmental constraints into structured control programs. However, policy generation in open-domain embodied environments suffers from two fundamental limitations: (i) delayed decoding caused by repetitive prefill computation over long prompts, and (ii) limited robustness due to fully generative decoding, which often produces API mismatches, missing safety guards, and unstable control logic. To address these limitations, we present FCGraft, a Functional Cache Grafting framework. FCGraft maintains a library of function-level validated code skeletons and their associated prompt-level Transformer key-value (KV) caches, and synthesizes new policies by retrieving relevant functions and grafting their KV caches when a new task is provided. Given retrieved function caches, FCGraft performs cache grafting via stitching, which composes cached function segments into a composite policy, and patching, which locally adapts only the necessary code regions to satisfy task-specific parameters and constraints with minimal additional decoding. By eliminating redundant prefill computation, this approach reduces generation latency, while reusing validated control structures improves robustness over prompt-level caching methods RAGCache, achieving 18.31% higher task success rate and 2.3x faster policy synthesis.
