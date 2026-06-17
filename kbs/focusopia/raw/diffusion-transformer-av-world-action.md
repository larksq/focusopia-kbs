---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2267
focusopia_cluster_tags:
  - focusopia/cluster/diffusion-transformer-av-world-action-2267
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/diffusion-transformer-av-world-action-2267
---

# Diffusion Transformer AV World-Action

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-616e4e45698a",
  "source_nickname": "Diffusion Transformer AV World-Action",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:11:47.422Z",
  "batch_id": "manual-2026-06-15-7ef4ce927d45",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Diffusion Transformer World-Action Model for AV Scene Prediction.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Diffusion Transformer World-Action Model for AV Scene Prediction",
  "url": "https://arxiv.org/abs/2606.12987",
  "canonical_url": "https://arxiv.org/abs/2606.12987",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Ruslan Sharifullin, Benjamin Jiang, Kai Xi Chew",
  "site_name": "arXiv",
  "published_at": "2026-06-11T07:24:12Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:11:47.422Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Diffusion Transformer World-Action Model for AV Scene Prediction
Authors: Ruslan Sharifullin, Benjamin Jiang, Kai Xi Chew
arXiv: 2606.12987
URL: https://arxiv.org/abs/2606.12987

Abstract:
Action-conditioned world models let an autonomous vehicle predict future camera scenes from its own planned controls, enabli

## Metadata Text
Manual source: Diffusion Transformer World-Action Model for AV Scene Prediction
Topic: Robot VLA, simulations, and physical general intelligence
Author: Ruslan Sharifullin, Benjamin Jiang, Kai Xi Chew
Site: arXiv

## Source Text
Title: Diffusion Transformer World-Action Model for AV Scene Prediction
Authors: Ruslan Sharifullin, Benjamin Jiang, Kai Xi Chew
arXiv: 2606.12987
URL: https://arxiv.org/abs/2606.12987

Abstract:
Action-conditioned world models let an autonomous vehicle predict future camera scenes from its own planned controls, enabling planning and simulation without real-world rollouts, but at compact, trainable scale the futures are ambiguous and the field's standard distortion metrics actively mislead: they reward a blurry regression mean over a realistic prediction. We confront this with a compact latent world model that, given the present front-camera latent and a sequence of ego-actions, predicts future scene latents a frozen decoder renders to $256 \times 256$ frames up to 8 seconds ahead, evaluated on 150 held-out nuScenes scenes. We first benchmark where to predict: across six frozen encoders spanning four representation families, V-JEPA2 with temporal context reduces steering RMSE by 40% over the best single-frame encoder. We then train a latent Diffusion Transformer (DiT) and, through a controlled diagnosis, identify the four ingredients it needs: spatial tokens, the $x_0$ objective, residual anchoring, and sampling matched to target uncertainty. In a Stable-Diffusion-VAE encode-predict-decode pipeline we expose the central tension: distortion metrics (cosine similarity, SSIM) favor the blurry mean, masking that the diffusion model is far closer to the real frame distribution. Inception-based FID and KID reveal a clean perception-distortion frontier: diffusion attains KID 0.078 versus 0.375 for regression ($4.8\times$ better), and a deployable train-derived calibration makes this practical without test-time ground truth. The model is genuinely action-controllable (steering drives scene displacement, Spearman $ρ= 0.81$, vs $-0.18$ for regression). We trace limited single-pass motion to a shared-present anchor and engineer a compact 1.7M-parameter "jump" model that recovers full ground-truth motion magnitude ($1.02\times$ GT), where single-pass models capture less than half.
