---
doc_type: short
full_text: sources/3603 - dMLLM-TTS - Self-Verified and Efficient Test-Time Scaling for Diffusion Multi-Modal Large Language Models.md
---

# 3603. dMLLM-TTS: Self-Verified and Efficient Test-Time Scaling for Diffusion Multi-Modal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** dMLLM-TTS: Self-Verified and Efficient Test-Time Scaling for Diffusion Multi-Modal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xin_dMLLM-TTS_Self-Verified_and_Efficient_Test-Time_Scaling_for_Diffusion_Multi-Modal_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xin_dMLLM-TTS_Self-Verified_and_Efficient_Test-Time_Scaling_for_Diffusion_Multi-Modal_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Multi-modal Large Language Models (dMLLMs) have recently emerged as a novel architecture
unifying image generation and understanding. However, developing effective and efficient Test-Time
Scaling (TTS) methods to unlock their full generative potential remains an underexplored challenge.
To address this, we propose dMLLM-TTS, a novel framework operating on two complementary scaling
axes: (1) trajectory exploration scaling to enhance the diversity of generated hypotheses, and (2)
iterative refinement scaling for stable generation. Conventional TTS approaches typically perform
linear search across these two dimensions, incurring substantial computational costs of O(NT) and
requiring an external verifier for best-of-N selection. To overcome these limitations, we propose
two innovations. First, we design an efficient hierarchical search algorithm with O(N+T) complexity
that adaptively expands and prunes sampling trajectories. Second, we introduce a self-verified
feedback mechanism that leverages the dMLLMs' intrinsic image understanding capabilities to assess
text-image alignment, eliminating the need for external verifier. Extensive experiments on the
GenEval benchmark across three representative dMLLMs (e.g., Lumina-DiMOO, MMaDA, Muddit) show that
our framework substantially improves generation quality while achieving up to 6x greater efficiency
than linear search.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3603 - dMLLM-TTS - Self-Verified and Efficient Test-Time Scaling for Diffusion Multi-Modal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xin, Yi, Luo, Siqi, Xu, Tianxiang, Qin, Qi, Chen, Haoxing, Zhu, Kaiwen, Zhang, Zhiwei, He, Yangfan, Zhang, Rongchao, Bai, Jinbin, Cao, Shuo, Fu, Bin, He, Junjun, Liu, Yihao, Cao, Yuewen, Liu, Xiaohong

