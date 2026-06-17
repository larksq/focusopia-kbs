---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1953
focusopia_cluster_tags:
  - focusopia/cluster/latent-video-world-models-1953
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/latent-video-world-models-1953
---

# Latent Video World Models

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-aed627552710",
  "source_nickname": "Latent Video World Models",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T00:44:21.604Z",
  "batch_id": "manual-2026-06-10-92b09b2f7c80",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: Latent Spatial Memory for Video World Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Latent Spatial Memory for Video World Models",
  "url": "https://arxiv.org/abs/2606.09828",
  "canonical_url": "https://arxiv.org/abs/2606.09828",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, Bohan Zhuang",
  "site_name": "arXiv",
  "published_at": "2026-06-08T17:59:54Z",
  "updated_at": "",
  "observed_at": "2026-06-10T00:44:21.604Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Latent Spatial Memory for Video World Models
Authors: Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, Bohan Zhuang
arXiv: https://arxiv.org/abs/2606.09828
Published: 2026-06-08
Selection rationale: Newly visible refreshed trending paper; adds latent

## Metadata Text
Manual source: Latent Spatial Memory for Video World Models
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, Bohan Zhuang
Site: arXiv

## Source Text
Title: Latent Spatial Memory for Video World Models
Authors: Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, Bohan Zhuang
arXiv: https://arxiv.org/abs/2606.09828
Published: 2026-06-08
Selection rationale: Newly visible refreshed trending paper; adds latent 3D spatial memory for video world models, distinct from policy/VLA scaling.
Abstract: Video world models that maintain 3D spatial consistency across generated frames typically rely on explicit point cloud memory constructed in RGB space. This design is both computationally expensive, requiring repeated rendering and VAE encoding, and inherently lossy, as the round trip through pixel space discards rich features of the learned latent representation. In this paper, we introduce \emph{latent spatial memory} for video world models, a persistent 3D cache that stores scene information directly in the diffusion latent space, avoiding pixel-space reconstruction. Building on this, we propose Mirage, a latent-space spatial memory framework that constructs the memory by lifting latent tokens into 3D via depth-guided back-projection and queries it by synthesizing novel views through direct latent-space warping. This unified formulation eliminates both the information loss of pixel-space reconstruction and the computational burden of repeated encoding and rendering. Experiments show that latent spatial memory achieves up to \textbf{10.57}$\times$ faster end-to-end video generation and \textbf{55}$\times$ reduction in memory footprint relative to explicit 3D baselines. Leveraging the geometric prior of the diffusion model, Mirage attains state-of-the-art performance on WorldScore and strong reconstruction quality on RealEstate10K.
