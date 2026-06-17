---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2027
focusopia_cluster_tags:
  - focusopia/cluster/prediction-over-reconstruction-latents-2027
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/prediction-over-reconstruction-latents-2027
---

# Prediction-Over-Reconstruction Latents

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-853f861b6ecf",
  "source_nickname": "Prediction-Over-Reconstruction Latents",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T02:46:13.427Z",
  "batch_id": "manual-2026-06-10-0739f3a83d00",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction",
  "url": "https://arxiv.org/abs/2606.07687",
  "canonical_url": "https://arxiv.org/abs/2606.07687",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Jewon Yeom, Hanseul Kim, Jeongjae Park, Sungmok Jung, Jaejin Lee, Taesup Kim",
  "site_name": "arXiv",
  "published_at": "2026-06-05T04:43:02Z",
  "updated_at": "",
  "observed_at": "2026-06-10T02:46:13.427Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction
Authors: Jewon Yeom, Hanseul Kim, Jeongjae Park, Sungmok Jung, Jaejin Lee, Taesup Kim
arXiv: 2606.07687
URL: https://arxiv.org/abs/2606.07687
Abstract:
Video world models are increasingly used to provide predictive visual repres

## Metadata Text
Manual source: What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction
Topic: Robot VLA, simulations, and physical general intelligence
Author: Jewon Yeom, Hanseul Kim, Jeongjae Park, Sungmok Jung, Jaejin Lee, Taesup Kim
Site: arXiv

## Source Text
Title: What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction
Authors: Jewon Yeom, Hanseul Kim, Jeongjae Park, Sungmok Jung, Jaejin Lee, Taesup Kim
arXiv: 2606.07687
URL: https://arxiv.org/abs/2606.07687
Abstract:
Video world models are increasingly used to provide predictive visual representations, yet it remains unclear which pretraining signals induce action-relevant structure in their latent spaces. We study this question through a unified probe-based evaluation across diverse encoder families, including image-only self-supervision, video pretraining with and without latent prediction, reconstruction-based autoencoders, diffusion models, and shortcut-forcing dynamics models. Using a common inverse-dynamics probing objective, we find that action-relevant structure is driven primarily by temporal video pretraining rather than pixel reconstruction fidelity: models with strong pixel decoding quality can exhibit near-zero action recoverability, while video-pretrained self-supervised encoders consistently achieve the best Pareto trade-off between visual fidelity and action prediction. Comparing V-JEPA and VideoMAE further shows that most gains arise from natural-video temporal context, with feature-level latent prediction providing a smaller additional benefit. These trends transfer across robotic benchmarks, though CALVIN reveals that static-environment tasks can partially mask the importance of temporal structure by allowing strong image priors to suffice. Finally, inverse-dynamics supervision substantially improves robustness to visual corruption, suggesting that action-aware objectives regularize latent geometry beyond clean-setting performance. Our results identify temporal predictive structure -- not reconstruction fidelity -- as the primary ingredient underlying action-relevant video representations.
