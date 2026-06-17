---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2115
focusopia_cluster_tags:
  - focusopia/cluster/claw-r1-middleware-2115
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/claw-r1-middleware-2115
---

# Claw-R1 Middleware

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-4d0f2e52b962",
  "source_nickname": "Claw-R1 Middleware",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:28:38.348Z",
  "batch_id": "manual-2026-06-10-5cd59417806a",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: Claw-R1: A Step-Level Data Middleware System for Agentic Reinforcement Learning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Claw-R1: A Step-Level Data Middleware System for Agentic Reinforcement Learning",
  "url": "https://arxiv.org/abs/2606.09138",
  "canonical_url": "https://arxiv.org/abs/2606.09138",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Daoyu Wang, Mingyue Cheng, Qingchuan Li, Shuo Yu, Jie Ouyang, Qi Liu",
  "site_name": "arXiv",
  "published_at": "2026-06-08T07:35:18Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:28:38.348Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Claw-R1: A Step-Level Data Middleware System for Agentic Reinforcement Learning
Authors: Daoyu Wang, Mingyue Cheng, Qingchuan Li, Shuo Yu, Jie Ouyang, Qi Liu
arXiv: 2606.09138
URL: https://arxiv.org/abs/2606.09138
Abstract:
Agentic reinforcement learning (RL) has become an important post-training paradigm for tu

## Metadata Text
Manual source: Claw-R1: A Step-Level Data Middleware System for Agentic Reinforcement Learning
Topic: AI agents, autonomy, and verification
Author: Daoyu Wang, Mingyue Cheng, Qingchuan Li, Shuo Yu, Jie Ouyang, Qi Liu
Site: arXiv

## Source Text
Title: Claw-R1: A Step-Level Data Middleware System for Agentic Reinforcement Learning
Authors: Daoyu Wang, Mingyue Cheng, Qingchuan Li, Shuo Yu, Jie Ouyang, Qi Liu
arXiv: 2606.09138
URL: https://arxiv.org/abs/2606.09138
Abstract:
Agentic reinforcement learning (RL) has become an important post-training paradigm for turning LLMs from static chatbots into interactive agents, giving rise to representative applications such as OpenClaw. Existing work mainly focuses on policy optimization algorithms and training frameworks, but pays less attention to the full data lifecycle of agent-environment interactions, from data production to training consumption. To bridge this gap, we present Claw-R1, an interactive step-level data middleware system for agentic RL. Claw-R1 connects heterogeneous agent runtimes with RL training backends through two core components: a Gateway Server and a Data Pool. The Gateway Server captures multi-turn interaction steps through a unified LLM API entry point, while the Data Pool organizes them into step-level records consisting of prompt IDs, response IDs, rewards and other metadata. In our demo, users can interactively inspect live trajectories, examine the state, action, and reward of each step, curate data by quality and readiness, and configure training-ready batches for different downstream RL algorithms. Overall, Claw-R1 treats agent interaction traces as managed data assets rather than temporary runtime logs. Through this demonstration, we hope to encourage the community to recognize the importance of data management in agentic RL. Our code is available at https://github.com/AgentR1/Claw-R1 and the demonstration video can be found at link https://youtu.be/Pw47dAOw6B0.
