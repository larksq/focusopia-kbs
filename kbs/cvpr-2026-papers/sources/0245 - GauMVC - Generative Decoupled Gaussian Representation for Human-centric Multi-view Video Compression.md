---
doc_type: source
venue: CVPR 2026
paper_index: 245
---

# 0245. GauMVC: Generative Decoupled Gaussian Representation for Human-centric Multi-view Video Compression

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_GauMVC_Generative_Decoupled_Gaussian_Representation_for_Human-centric_Multi-view_Video_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_GauMVC_Generative_Decoupled_Gaussian_Representation_for_Human-centric_Multi-view_Video_Compression_CVPR_2026_paper.pdf
- Authors: Yan, Ruoke, Yang, Mingjia, Zhang, Xinfeng, Tang, Haocheng, Yin, Qian, Deng, Zhipin, Zhang, Kai, Zhang, Li, Ma, Siwei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0245 - GauMVC - Generative Decoupled Gaussian Representation for Human-centric Multi-view Video Compression]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Human-centric multi-view video has a clear semantic structure: a static background and dynamic human
motion. We propose a generative compression framework that explicitly decouples these components.
The background is modeled once with 3D Gaussian Splatting, while the human is represented by a
personalized Gaussian avatar reconstructed from a sparse set of key views that are transmitted only
once and driven by compact per-frame pose parameters from the Skinned Multi-Person Linear (SMPL)
model. The encoder sends only three elements: the background, the key views, and the SMPL
parameters, enabling high-fidelity multi-viewpoint synthesis at dramatically reduced bitrates. This
shifts compression from low-level redundancy removal to semantics-aware generative modeling.
Experiments across multiple human-centric datasets demonstrate superior rate-distortion performance,
particularly for long and densely captured sequences, and naturally enable semantic editing.

