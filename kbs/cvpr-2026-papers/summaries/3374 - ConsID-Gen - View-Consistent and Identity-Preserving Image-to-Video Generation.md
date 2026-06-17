---
doc_type: short
full_text: sources/3374 - ConsID-Gen - View-Consistent and Identity-Preserving Image-to-Video Generation.md
---

# 3374. ConsID-Gen: View-Consistent and Identity-Preserving Image-to-Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ConsID-Gen: View-Consistent and Identity-Preserving Image-to-Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_ConsID-Gen_View-Consistent_and_Identity-Preserving_Image-to-Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_ConsID-Gen_View-Consistent_and_Identity-Preserving_Image-to-Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Image-to-Video generation (I2V) animates a static image into a temporally coherent video sequence
following textual instructions, yet preserving fine-grained object identity under changing
viewpoints remains a persistent challenge. Unlike text-to-video models, existing I2V pipelines often
suffer from appearance drift and geometric distortion, artifacts we attribute to the sparsity of
single-view 2D observations and weak cross-modal alignment. Here we address this problem from both
data and model perspectives. First, we curate ConsIDVid, a large-scale object-centric dataset built
with a scalable pipeline for high-quality, temporally aligned videos, and establish ConsIDVid-Bench,
where we present a novel benchmarking and evaluation framework for multi-view consistency using
metrics sensitive to subtle geometric and appearance deviations. We further propose ConsID-Gen, a
view-assisted I2V generation framework that augments the first frame with unposed auxiliary views
and fuses semantic and structural cues via a dual-stream visual-geometric encoder as well as a
text-visual connector, yielding unified conditioning for a Diffusion Transformer backbone.
Experiments across ConsIDVid-Bench demonstrate that ConsID-Gen consistently outperforms in multiple
metrics, with the best overall performance surpassing leading video generation models like Wan2.1
and HunyuanVideo, delivering superior identity fidelity and temporal coherence under challenging
real-world scenarios. Our model and dataset are at https://myangwu.github.io/ConsID-Gen.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3374 - ConsID-Gen - View-Consistent and Identity-Preserving Image-to-Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Mingyang, Mishra, Ashirbad, Dey, Soumik, Xing, Shuo, Ravipati, Naveen, Wu, Hansi, Li, Binbin, Tu, Zhengzhong

