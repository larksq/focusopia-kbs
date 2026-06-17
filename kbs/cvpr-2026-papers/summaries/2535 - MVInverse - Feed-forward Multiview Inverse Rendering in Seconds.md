---
doc_type: short
full_text: sources/2535 - MVInverse - Feed-forward Multiview Inverse Rendering in Seconds.md
---

# 2535. MVInverse: Feed-forward Multiview Inverse Rendering in Seconds

**Source type:** CVPR 2026 accepted paper
**Paper title:** MVInverse: Feed-forward Multiview Inverse Rendering in Seconds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MVInverse_Feed-forward_Multiview_Inverse_Rendering_in_Seconds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MVInverse_Feed-forward_Multiview_Inverse_Rendering_in_Seconds_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view inverse rendering aims to recover geometry, materials, and illumination consistently
across multiple viewpoints. Existing single-view approaches often ignore cross-view relationships,
leading to inconsistent results, while multi-view optimization methods rely on slow differentiable
rendering and per-scene refinement, making them computationally expensive and hard to scale. To
address these limitations, we introduce a feed-forward multi-view inverse rendering framework that
directly predicts spatially varying albedo, metallicity, roughness, diffuse shading, and surface
normals from sequences of RGB images. By alternating attention across views, our model captures both
intra-view long-range lighting interactions and inter-view material consistency, enabling coherent
scene-level reasoning within a single forward pass. Due to the scarcity of real-world training data,
models trained on existing synthetic datasets often struggle to generalize to real-world scenes. To
overcome this limitation, we propose a consistency-based finetuning strategy that leverages
unlabeled real-world videos to enhance both multi-view coherence and robustness under in-the-wild
conditions. Extensive experiments on benchmark datasets demonstrate that our method achieves
state-of-the-art performance in terms of multi-view consistency, material and normal estimation
quality, and generalization to real-world imagery.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2535 - MVInverse - Feed-forward Multiview Inverse Rendering in Seconds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Xiangzuo, Ren, Chengwei, Zhou, Jun, Li, Xiu, Liu, Yuan

