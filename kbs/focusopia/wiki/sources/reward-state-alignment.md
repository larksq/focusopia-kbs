---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2235
focusopia_cluster_tags:
  - focusopia/cluster/reward-state-alignment-2235
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-state-alignment-2235
---

# Reward-State Alignment

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-61946925f9f0",
  "source_nickname": "Reward-State Alignment",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T08:05:13.267Z",
  "batch_id": "manual-2026-06-10-a41cf88d902f",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: Back on Track: Aligning Rewards and States for Reasoning in Diffusion Large Language Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Back on Track: Aligning Rewards and States for Reasoning in Diffusion Large Language Models",
  "url": "https://arxiv.org/abs/2606.08501",
  "canonical_url": "https://arxiv.org/abs/2606.08501",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Yawen Shao, Jie Xiao, Kai Zhu, Yu Liu, Hongchen Luo, Xueyang Fu, Yang Cao, Wei Zhai, Zheng-Jun Zha",
  "site_name": "arXiv",
  "published_at": "2026-06-07T07:59:55Z",
  "updated_at": "",
  "observed_at": "2026-06-10T08:05:13.267Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Back on Track: Aligning Rewards and States for Reasoning in Diffusion Large Language Models
Authors: Yawen Shao, Jie Xiao, Kai Zhu, Yu Liu, Hongchen Luo, Xueyang Fu, Yang Cao, Wei Zhai, Zheng-Jun Zha
arXiv: 2606.08501
URL: https://arxiv.org/abs/2606.08501
Abstract:
Reinforcement learning (RL) holds immense promi

## Metadata Text
Manual source: Back on Track: Aligning Rewards and States for Reasoning in Diffusion Large Language Models
Topic: AI agents, autonomy, and verification
Author: Yawen Shao, Jie Xiao, Kai Zhu, Yu Liu, Hongchen Luo, Xueyang Fu, Yang Cao, Wei Zhai, Zheng-Jun Zha
Site: arXiv

## Source Text
Title: Back on Track: Aligning Rewards and States for Reasoning in Diffusion Large Language Models
Authors: Yawen Shao, Jie Xiao, Kai Zhu, Yu Liu, Hongchen Luo, Xueyang Fu, Yang Cao, Wei Zhai, Zheng-Jun Zha
arXiv: 2606.08501
URL: https://arxiv.org/abs/2606.08501
Abstract:
Reinforcement learning (RL) holds immense promise for enhancing the reasoning capabilities of diffusion large language models (dLLMs). However, progress is fundamentally constrained by a dual misalignment between authentic generation trajectory and the gradient update process: (i) Process-reward misalignment. Sparse, terminal rewards are indiscriminately assigned to all intermediate steps of the generation process, failing to provide discriminative credit assignment. (ii) State-trajectory misalignment. Policy updates are often diverted toward artificial, out-of-trajectory states, squandering gradients on less informative samples. To address these limitations, we introduce Process Aligned Policy Optimization (PAPO), a novel framework that holistically aligns the RL update with the dLLM's generative trajectory via Step-Aware Process Rewards (SPR) that transform sparse terminal rewards into dense, step-wise credit, and Entropy-Guided Historical Re-enactment (EHR) that replays authentic trajectories at high-uncertainty steps. Extensive experiments on four benchmarks demonstrate that PAPO significantly outperforms baselines, achieving gains of up to 4.5% on GSM8K, 4.8% on MATH500, 42.2% on Countdown and 16.1% on Sudoku.
