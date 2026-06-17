---
doc_type: short
full_text: sources/0438 - VideoCoF - Unified Video Editing with Temporal Reasoner.md
---

# 0438. VideoCoF: Unified Video Editing with Temporal Reasoner

**Source type:** CVPR 2026 accepted paper
**Paper title:** VideoCoF: Unified Video Editing with Temporal Reasoner
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_VideoCoF_Unified_Video_Editing_with_Temporal_Reasoner_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_VideoCoF_Unified_Video_Editing_with_Temporal_Reasoner_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing video editing methods face a critical trade-off: expert models offer precision but rely on
task-specific priors like masks, hindering unification; conversely, unified temporal in-context
learning models are mask-free but lack explicit spatial cues, leading to weak instruction-to-region
mapping and imprecise localization. To resolve this conflict, we propose VideoCoF, a novel
Chain-of-Frames approach inspired by Chain-of-Thought reasoning. VideoCoF enforces a "seeing,
reasoning, then editing" procedure by compelling the video diffusion model to first predict
reasoning tokens (edit-region latents) before generating the target video tokens. This explicit
reasoning step removes the need for user-provided masks while achieving precise
instruction-to-region alignment and fine-grained video editing. Furthermore, we introduce a RoPE
alignment strategy that leverages these reasoning tokens to ensure motion alignment and enable
length extrapolation beyond the training duration. We demonstrate that with a minimal data cost of
only 50k video pairs, VideoCoF achieves state-of-the-art performance on VideoCoF-Bench, validating
the efficiency and effectiveness of our approach. Our code, weight, data are available at
https://github.com/knightyxp/VideoCoF.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/0438 - VideoCoF - Unified Video Editing with Temporal Reasoner]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Xiangpeng, Xie, Ji, Yang, Yiyuan, Ma, Yue, Huang, Yan, Xu, Min, Wu, Qiang

