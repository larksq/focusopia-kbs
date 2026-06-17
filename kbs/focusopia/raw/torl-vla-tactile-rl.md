---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2037
focusopia_cluster_tags:
  - focusopia/cluster/torl-vla-tactile-rl-2037
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/torl-vla-tactile-rl-2037
---

# TORL-VLA Tactile RL

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-596c2e903a2f",
  "source_nickname": "TORL-VLA Tactile RL",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:37:55.000Z",
  "batch_id": "manual-2026-06-10-f894e451253b",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation",
  "url": "https://arxiv.org/abs/2606.09337",
  "canonical_url": "https://arxiv.org/abs/2606.09337",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Huaihang Zheng, Yi Yang, Kai Ma, Shenglin Xu, Tian Xie, Guozheng Li, Xiangyu Wang, Yiren Ma, Si Liu, Yinian Mao, Baoxu Liu",
  "site_name": "arXiv",
  "published_at": "2026-06-08T11:05:05Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:37:55.000Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation
Authors: Huaihang Zheng, Yi Yang, Kai Ma, Shenglin Xu, Tian Xie, Guozheng Li, Xiangyu Wang, Yiren Ma, Si Liu, Yinian Mao, Baoxu Liu
arXiv: 2606.09337
URL: https://arxiv.org/abs/2606.09337
Abstract:
Vision-Language-Action (VLA) m

## Metadata Text
Manual source: TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation
Topic: AI agents, autonomy, and verification
Author: Huaihang Zheng, Yi Yang, Kai Ma, Shenglin Xu, Tian Xie, Guozheng Li, Xiangyu Wang, Yiren Ma, Si Liu, Yinian Mao, Baoxu Liu
Site: arXiv

## Source Text
Title: TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation
Authors: Huaihang Zheng, Yi Yang, Kai Ma, Shenglin Xu, Tian Xie, Guozheng Li, Xiangyu Wang, Yiren Ma, Si Liu, Yinian Mao, Baoxu Liu
arXiv: 2606.09337
URL: https://arxiv.org/abs/2606.09337
Abstract:
Vision-Language-Action (VLA) models have become a powerful framework for robotic manipulation, and recent studies have introduced tactile or force feedback into VLAs to address contact-rich tasks. However, these models are typically deployed as offline policies. When contact conditions shift from the training distribution, the policy cannot perform online adaptation, leading to problems such as inappropriate contact forces and inefficient retries. Therefore, we propose TORL-VLA, a tactile-guided online reinforcement learning framework that couples tactile feedback with policy refinement for contact-rich manipulation. Our method introduces a tactile-derived wrench-aware VLA to predict reference actions and future wrench sequences, while a lightweight online RL module is used to refine the reference actions. To stabilize learning from mixed exploratory policy-generated and human-intervention data, we introduce an intervention-censored critic that prevents post-intervention success from being wrongly credited to policy-generated actions preceding intervention. Real-robot experiments on long-horizon contact-rich tasks, including latch manipulation, coffee-cup placement, and egg handling, show that TORL-VLA improves success rates at both subtask and full-task levels, as well as time-bounded execution efficiency over strong baselines.
