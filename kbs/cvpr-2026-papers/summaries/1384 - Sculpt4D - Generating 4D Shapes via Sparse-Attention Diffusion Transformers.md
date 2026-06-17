---
doc_type: short
full_text: sources/1384 - Sculpt4D - Generating 4D Shapes via Sparse-Attention Diffusion Transformers.md
---

# 1384. Sculpt4D: Generating 4D Shapes via Sparse-Attention Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sculpt4D: Generating 4D Shapes via Sparse-Attention Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Sculpt4D_Generating_4D_Shapes_via_Sparse-Attention_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Sculpt4D_Generating_4D_Shapes_via_Sparse-Attention_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent breakthroughs in 3D generative modeling have yielded remarkable progress in static shape
synthesis, yet truly dynamic 4D generation remains elusive, hindered by temporal artifacts and
prohibitive computational demand. We present Sculpt4D, a native 4D generative framework that
seamlessly integrates efficient temporal modeling into a pretrained 3D Diffusion Transformer
(Hunyuan3D 2.1), thereby mitigating the scarcity of 4D training data. At its core lies a Block
Sparse Attention mechanism that preserves object identity by anchoring to the initial frame while
capturing rich motion dynamics via a time-decaying sparse mask. This design faithfully models
complex spatiotemporal dependencies with high fidelity, while sidestepping the quadratic overhead of
full attention and reducing network total computation by 56%. Consequently, Sculpt4D establishes a
new state-of-the-art in temporally coherent 4D synthesis, charting a path toward efficient and
scalable 4D generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1384 - Sculpt4D - Generating 4D Shapes via Sparse-Attention Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Minghao, Hu, Wenbo, Xu, Jiale, Shan, Ying, Han, Kai

