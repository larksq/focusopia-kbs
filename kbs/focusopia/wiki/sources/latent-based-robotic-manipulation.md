---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2138
focusopia_cluster_tags:
  - focusopia/cluster/latent-based-robotic-manipulation-2138
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/latent-based-robotic-manipulation-2138
---

# Latent Based Robotic Manipulation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-27927d4c24c6",
  "source_nickname": "Latent Based Robotic Manipulation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:19:44.878Z",
  "batch_id": "manual-2026-06-10-b2167993e1ee",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Latent Diffusion Policy: Shaping Latent Spaces for Diffusion-Based Robotic Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Latent Diffusion Policy: Shaping Latent Spaces for Diffusion-Based Robotic Manipulation",
  "url": "https://arxiv.org/abs/2606.08657",
  "canonical_url": "https://arxiv.org/abs/2606.08657",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Zhexuan Zhou, Yichen Lai, Jinhao Zhang, Huizhe Li, Youmin Gong, Jie Mei",
  "site_name": "arXiv",
  "published_at": "2026-06-07T14:53:28Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:19:44.878Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Latent Diffusion Policy: Shaping Latent Spaces for Diffusion-Based Robotic Manipulation
Authors: Zhexuan Zhou, Yichen Lai, Jinhao Zhang, Huizhe Li, Youmin Gong, Jie Mei
arXiv: 2606.08657
URL: https://arxiv.org/abs/2606.08657
Abstract:
Diffusion-based visuomotor policies operating directly in raw action spaces co

## Metadata Text
Manual source: Latent Diffusion Policy: Shaping Latent Spaces for Diffusion-Based Robotic Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Zhexuan Zhou, Yichen Lai, Jinhao Zhang, Huizhe Li, Youmin Gong, Jie Mei
Site: arXiv

## Source Text
Title: Latent Diffusion Policy: Shaping Latent Spaces for Diffusion-Based Robotic Manipulation
Authors: Zhexuan Zhou, Yichen Lai, Jinhao Zhang, Huizhe Li, Youmin Gong, Jie Mei
arXiv: 2606.08657
URL: https://arxiv.org/abs/2606.08657
Abstract:
Diffusion-based visuomotor policies operating directly in raw action spaces conflate scene comprehension with trajectory generation within a single denoising process. The resulting velocity field must simultaneously encode scene information and generate precise trajectories, increasing learning complexity and limiting performance on tasks demanding precise temporal coordination across multiple arms. To simplify this joint learning problem, we introduce Latent Diffusion Policy (LDP), a two-stage framework performing flow matching in a deliberately shaped latent space. By absorbing scene understanding into an observation-conditioned CVAE encoder, LDP concentrates the conditional distribution of each observation. Consequently, the flow model avoids implicitly resolving scene-dependent structures; instead, it generates within a pre-concentrated distribution featuring a smoother velocity field, simplifying learning from limited demonstrations. Furthermore, to capture temporal dependencies among latent tokens, LDP trains with per-token diffusion forcing and employs staircase inference sampling to resolve the resulting distributional mismatch. We also propose reconstruction FID (rFID) as a lightweight proxy predicting downstream task success solely from latent space statistics. On coordination-intensive tasks from RoboTwin 2.0, LDP outperforms DP3 by a substantial margin and transfers effectively to real-world bimanual deployments.
