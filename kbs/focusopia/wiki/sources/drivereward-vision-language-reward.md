---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1934
focusopia_cluster_tags:
  - focusopia/cluster/drivereward-vision-language-reward-1934
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/drivereward-vision-language-reward-1934
---

# DriveReward Vision-Language Reward

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-565ba11169de",
  "source_nickname": "DriveReward Vision-Language Reward",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-09",
  "phase": "monitor",
  "generated_at": "2026-06-09T12:42:02.401Z",
  "batch_id": "manual-2026-06-09-2e37e919f5c4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: DriveReward: A Comprehensive Dataset and Generative Vision-Language Reward Model for Autonomous Driving.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "DriveReward: A Comprehensive Dataset and Generative Vision-Language Reward Model for Autonomous Driving",
  "url": "https://arxiv.org/abs/2606.08525",
  "canonical_url": "https://arxiv.org/abs/2606.08525",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Qimao Chen, Fang Li, Yuechen Luo, Zehan Zhang, Haiyang Sun, Fangzhen Li, Bing Wang, Guang Chen, Yang Ji, Jiong Deng, Hongwei Xie, Hangjun Ye, Long Chen, Yi Zhang",
  "site_name": "arXiv",
  "published_at": "2026-06-07T09:05:49Z",
  "updated_at": "",
  "observed_at": "2026-06-09T12:42:02.401Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: DriveReward: A Comprehensive Dataset and Generative Vision-Language Reward Model for Autonomous Driving
Authors: Qimao Chen, Fang Li, Yuechen Luo, Zehan Zhang, Haiyang Sun, Fangzhen Li, Bing Wang, Guang Chen, Yang Ji, Jiong Deng, Hongwei Xie, Hangjun Ye, Long Chen, Yi Zhang
arXiv: https://arxiv.org/abs/2606.0852

## Metadata Text
Manual source: DriveReward: A Comprehensive Dataset and Generative Vision-Language Reward Model for Autonomous Driving
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Qimao Chen, Fang Li, Yuechen Luo, Zehan Zhang, Haiyang Sun, Fangzhen Li, Bing Wang, Guang Chen, Yang Ji, Jiong Deng, Hongwei Xie, Hangjun Ye, Long Chen, Yi Zhang
Site: arXiv

## Source Text
Title: DriveReward: A Comprehensive Dataset and Generative Vision-Language Reward Model for Autonomous Driving
Authors: Qimao Chen, Fang Li, Yuechen Luo, Zehan Zhang, Haiyang Sun, Fangzhen Li, Bing Wang, Guang Chen, Yang Ji, Jiong Deng, Hongwei Xie, Hangjun Ye, Long Chen, Yi Zhang
arXiv: https://arxiv.org/abs/2606.08525
Published: 2026-06-07
Selection rationale: Vision-language reward model and counterfactual driving dataset; useful for reward interfaces and safety evaluation.
Abstract: Reward models play a pivotal role in reinforcement learning (RL) and multi-modal trajectory selection for autonomous driving. However, acquiring such rewards typically relies on hand-crafted rule-based objectives or perception ground truth, which hinders generalization for data-scaling. While Vision-Language Models (VLMs) have demonstrated feasibility as reward models in other domains, their effectiveness in driving tasks remains underexplored. In this work, we bridge this gap by (1) introducing DriveReward, a reasoning trajectory evaluation dataset rigorously labeled via temporally-grounded visual guidance, and augmented with counterfactual driving behaviors., (2) alongside a specialized Vision-Language Reward Model. To address the scarcity of failure cases in conventional datasets, we propose a counterfactual data annotation scheme to construct cases encompassing diverse driving styles and erroneous behaviors. Evaluations on our proposed benchmark reveal that even leading open-source and proprietary VLMs fail to excel across all tasks, highlighting significant room for improvement in existing models. Building on these findings, we subsequently tailor a specialized 1B reward model that outperforms larger VLMs on task-specific reward alignment. Finally, we validate our reward model's effectiveness by integrating it into RL finetuning and multi-modal trajectory scoring across multiple baselines, achieving performance comparable to rule-based reward calculations in both open-loop and closed-loop evaluation.
