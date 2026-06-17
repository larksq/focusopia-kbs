---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2123
focusopia_cluster_tags:
  - focusopia/cluster/dexpie-policy-improvement-2123
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/dexpie-policy-improvement-2123
---

# DexPIE Policy Improvement

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-137208b451b2",
  "source_nickname": "DexPIE Policy Improvement",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:49:47.787Z",
  "batch_id": "manual-2026-06-10-586c976e0d39",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: DexPIE: Stable Dexterous Policy Improvement from Real-World Experience.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "DexPIE: Stable Dexterous Policy Improvement from Real-World Experience",
  "url": "https://arxiv.org/abs/2606.09615",
  "canonical_url": "https://arxiv.org/abs/2606.09615",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Ruizhe Liao, Wenrui Chen, Liangji Zeng, Haoran Lin, Fan Yang, Kailun Yang, Yaonan Wang",
  "site_name": "arXiv",
  "published_at": "2026-06-08T15:21:45Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:49:47.787Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: DexPIE: Stable Dexterous Policy Improvement from Real-World Experience
Authors: Ruizhe Liao, Wenrui Chen, Liangji Zeng, Haoran Lin, Fan Yang, Kailun Yang, Yaonan Wang
arXiv: 2606.09615
URL: https://arxiv.org/abs/2606.09615
Abstract:
Dexterous manipulation presents substantial challenges for imitation learning du

## Metadata Text
Manual source: DexPIE: Stable Dexterous Policy Improvement from Real-World Experience
Topic: Robot VLA, simulations, and physical general intelligence
Author: Ruizhe Liao, Wenrui Chen, Liangji Zeng, Haoran Lin, Fan Yang, Kailun Yang, Yaonan Wang
Site: arXiv

## Source Text
Title: DexPIE: Stable Dexterous Policy Improvement from Real-World Experience
Authors: Ruizhe Liao, Wenrui Chen, Liangji Zeng, Haoran Lin, Fan Yang, Kailun Yang, Yaonan Wang
arXiv: 2606.09615
URL: https://arxiv.org/abs/2606.09615
Abstract:
Dexterous manipulation presents substantial challenges for imitation learning due to its high-dimensional action space and complex contact-rich dynamics. Policies trained purely from demonstrations often suffer from compounding errors during deployment and require large amounts of expert data to achieve reliable performance. To move beyond the limitations of demonstration data, in this work, we propose DexPIE, a post-training framework for dexterous policy improvement from experience collected through real-world deployment. First, DexPIE enables effective exploration coverage through a dexterous-hand-adapted intervention system and multi-stage DAgger-style data collection across initial and intermediate task stages, providing reliable supervision for accurate policy evaluation. To reduce temporal noise between post-training rollouts and demonstration data, we introduce asynchronous inference in the relative action space, which better aligns rollout data with demonstrated behavior and allows the critic to learn a value function induced by a more consistent underlying policy. Finally, DexPIE improves the policy through conditioning on a continuous optimality indicator, allowing the policy to leverage the quality of data in a more fine-grained manner. Across three challenging real-world dexterous manipulation tasks, DexPIE achieves a 37% improvement in success rate over the demonstration-based reference policy, outperforming all baseline methods and demonstrating stronger robustness. The source code and dataset will be made publicly available.
