---
doc_type: short
full_text: sources/3857 - VIVA - VLM-Guided Instruction-Based Video Editing with Reward Optimization.md
---

# 3857. VIVA: VLM-Guided Instruction-Based Video Editing with Reward Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** VIVA: VLM-Guided Instruction-Based Video Editing with Reward Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cong_VIVA_VLM-Guided_Instruction-Based_Video_Editing_with_Reward_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cong_VIVA_VLM-Guided_Instruction-Based_Video_Editing_with_Reward_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Instruction-based video editing aims to modify an input video according to a natural-language
instruction while preserving content fidelity and temporal coherence. However, existing
diffusion-based approaches are often trained on paired data of simple editing operations, which
fundamentally limits their ability to generalize to diverse and complex, real-world instructions. To
address this generalization gap, we propose VIVA, a scalable framework for instruction-based video
editing that leverages VLM-guided encoding and reward optimization. First, we introduce a VLM-based
instructor that encodes the textual instruction, the first frame of the source video, and an
optional reference image into visually-grounded instruction representations, providing fine-grained
spatial and semantic context for the diffusion transformer backbone. Second, we propose a
post-training stage, Edit-GRPO, which adapts Group Relative Policy Optimization to the domain of
video editing, directly optimizing the model for instruction-faithful, content-preserving, and
aesthetically pleasing edits using relative rewards. Furthermore, we propose a data construction
pipeline designed to synthetically generate diverse, high-fidelity paired video-instruction data of
basic editing operations. Extensive experiments show that VIVA achieves superior instruction
following, generalization, and editing quality over state-of-the-art methods.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/3857 - VIVA - VLM-Guided Instruction-Based Video Editing with Reward Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cong, Xiaoyan, Yang, Haotian, Wang, Angtian, Wang, Yizhi, Yang, Yiding, Zhang, Canyu, Ma, Chongyang

