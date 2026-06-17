---
doc_type: short
full_text: sources/2185 - Omni2Sound - Towards Unified Video-Text-to-Audio Generation.md
---

# 2185. Omni2Sound: Towards Unified Video-Text-to-Audio Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Omni2Sound: Towards Unified Video-Text-to-Audio Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_Omni2Sound_Towards_Unified_Video-Text-to-Audio_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_Omni2Sound_Towards_Unified_Video-Text-to-Audio_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Training a unified model integrating video-to-audio (V2A), text-to-audio (T2A), and joint
video-text-to-audio (VT2A) generation offers significant application flexibility, yet faces two
unexplored foundational challenges: (1) the scarcity of high-quality audio captions with tight V-A-T
alignment, leading to severe semantic conflict between multimodal conditions, and (2) cross-task and
intra-task competition, manifesting as an adverse V2A-T2A performance trade-off and modality bias in
the VT2A task. First, to address data scarcity, we introduce SoundAtlas, a large-scale dataset (470k
pairs) that significantly outperforms existing benchmarks and even human experts in quality. Powered
by a novel agentic pipeline, it integrates Vision-to-Language Compression to mitigate visual bias of
MLLMs, a Junior-Senior Agent Hand-off for a five times cost reduction, and rigorous Post-hoc
Filtering to ensure fidelity. Consequently, SoundAtlas delivers semantically rich and temporally
detailed captions with tight V-A-T alignment. Second, we propose Omni2Sound, a unified VT2A
diffusion model supporting flexible input modalities. To resolve the inherent cross-task and
intra-task competition, we design a three-stage multi-task progressive training schedule that
converts cross-task competition into joint optimization and mitigates modality bias in the VT2A
task, maintaining both audio-visual alignment and off-screen audio generation faithfulness. Finally,
we construct VGGSound-Omni, a comprehensive benchmark for unified evaluation, including challenging
off-screen tracks. With a standard DiT backbone, Omni2Sound achieves unified SOTA performance across
all three tasks within a single model, demonstrating strong generalization across benchmarks with
heterogeneous input conditions.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2185 - Omni2Sound - Towards Unified Video-Text-to-Audio Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Yusheng, Chen, Zehua, Jiang, Yuxuan, Ke, Qiuhong, Cai, Jianfei, Zhu, Jun

