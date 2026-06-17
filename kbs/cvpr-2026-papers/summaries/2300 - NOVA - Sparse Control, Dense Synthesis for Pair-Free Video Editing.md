---
doc_type: short
full_text: sources/2300 - NOVA - Sparse Control, Dense Synthesis for Pair-Free Video Editing.md
---

# 2300. NOVA: Sparse Control, Dense Synthesis for Pair-Free Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** NOVA: Sparse Control, Dense Synthesis for Pair-Free Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_NOVA_Sparse_Control_Dense_Synthesis_for_Pair-Free_Video_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_NOVA_Sparse_Control_Dense_Synthesis_for_Pair-Free_Video_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent video editing models have achieved impressive results, but most still require large-scale
paired datasets. Collecting such naturally aligned pairs at scale remains highly challenging and
constitutes a critical bottleneck, especially for local video editing data. Existing workarounds
transfer image editing to video through global motion control for pair-free video editing, but such
designs struggle with background and temporal consistency. In this paper, we propose NOVA: Sparse
Control & Dense Synthesis, a new framework for video editing. Specifically, the sparse branch
provides semantic guidance through user-edited keyframes distributed across the video, and the dense
branch continuously incorporates motion and texture information from the original video to maintain
high fidelity and coherence. Moreover, we introduce a degradation-simulation training strategy that
enables the model to learn motion reconstruction and temporal consistency by training on
artificially degraded videos, thus eliminating the need for paired data. Our extensive experiments
demonstrate that NOVA outperforms existing approaches in edit fidelity, motion preservation, and
temporal coherence.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/2300 - NOVA - Sparse Control, Dense Synthesis for Pair-Free Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Tianlin, Dai, Jiayi, Yuan, Chenpu, Lv, Zhengyao, Yang, Binxin, Yin, Hubery, Li, Chen, Lyu, Jing, Shan, Caifeng, Si, Chenyang

