---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2289
focusopia_cluster_tags:
  - focusopia/cluster/videomdm-2d-supervision-2289
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/videomdm-2d-supervision-2289
---

# VideoMDM 2D Supervision

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-504e28b055ec",
  "source_nickname": "VideoMDM 2D Supervision",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:27:27.282Z",
  "batch_id": "manual-2026-06-15-100764f6abad",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: VideoMDM: Towards 3D Human Motion Generation From 2D Supervision.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "VideoMDM: Towards 3D Human Motion Generation From 2D Supervision",
  "url": "https://arxiv.org/abs/2606.13364",
  "canonical_url": "https://arxiv.org/abs/2606.13364",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Amir Mann, Gal Michael Harari, Merav Keidar, Or Litany",
  "site_name": "arXiv",
  "published_at": "2026-06-11T13:49:23Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:27:27.282Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: VideoMDM: Towards 3D Human Motion Generation From 2D Supervision
Authors: Amir Mann, Gal Michael Harari, Merav Keidar, Or Litany
arXiv: 2606.13364
URL: https://arxiv.org/abs/2606.13364

Abstract:
We introduce VideoMDM, a diffusion-based framework that trains 3D human motion priors directly from accurate 2D poses

## Metadata Text
Manual source: VideoMDM: Towards 3D Human Motion Generation From 2D Supervision
Topic: Robot VLA, simulations, and physical general intelligence
Author: Amir Mann, Gal Michael Harari, Merav Keidar, Or Litany
Site: arXiv

## Source Text
Title: VideoMDM: Towards 3D Human Motion Generation From 2D Supervision
Authors: Amir Mann, Gal Michael Harari, Merav Keidar, Or Litany
arXiv: 2606.13364
URL: https://arxiv.org/abs/2606.13364

Abstract:
We introduce VideoMDM, a diffusion-based framework that trains 3D human motion priors directly from accurate 2D poses extracted from monocular videos, without any 3D ground truth. A pretrained 2D-to-3D lifter provides approximate 3D pose sequences that serve as a noisy teacher: these are diffused, denoised by the model in 3D, and supervised in 2D by reprojecting the prediction and comparing against accurate keypoints. We show that, under mild assumptions, a depth-weighted 2D reprojection loss is equivalent in expectation to direct 3D supervision, and we adapt standard 3D motion regularizers - velocity consistency and over-parameterized representation alignment - to this 2D setting. Unlike methods that lift 2D to 3D only at inference, VideoMDM learns a coherent 3D motion manifold during training. On HumanML3D it nearly closes the gap to fully 3D-supervised MDM (FID 0.88 vs 0.54); On real video datasets Fit3D and NBA the method learns to generate motions consistently preferred by humans, with strong quantitative results.
