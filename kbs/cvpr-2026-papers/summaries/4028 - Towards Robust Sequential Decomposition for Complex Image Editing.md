---
doc_type: short
full_text: sources/4028 - Towards Robust Sequential Decomposition for Complex Image Editing.md
---

# 4028. Towards Robust Sequential Decomposition for Complex Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Robust Sequential Decomposition for Complex Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Towards_Robust_Sequential_Decomposition_for_Complex_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Towards_Robust_Sequential_Decomposition_for_Complex_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in visual generative models have enabled high-fidelity image editing guided by human
instructions. However, these models often struggle with complex instructions involving combinatorial
editing operations or inter-step dependencies. This difficulty stems from the limitations of two
canonical paradigms: (1) single-turn editing, which attempts to apply all instructed edits in one
pass, often fails to parse the complex instruction accurately and causes undesired edits; and (2)
sequential editing can decompose the task into simpler steps but suffers from compounding errors
introduced by the sequential execution, leading to low-fidelity results. To derive a robust solution
for complex image editing, we examine editing behaviors of different paradigms under a unified
in-context editing framework, and study how the benefits of sequential decomposition can be balanced
against its error-accumulation drawbacks. We further develop a synthetic data pipeline that
constructs editing tasks of varying instruction complexity, allowing us to curate a large-scale
editing dataset with high-quality decomposed sequences. By finetuning on synthetic data, we
discovered that with properly designed editing paradigms, sequential decomposition yields robust
improvements even as task complexity increases. Furthermore, the decomposition skills learned from
synthetic tasks can transfer to real images by co-training with real-world editing data,
demonstrating the promise of sim-to-real generalization for tackling complex image editing across
broader domains.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/4028 - Towards Robust Sequential Decomposition for Complex Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Zilai, Cao, Mingdeng, Li, Zijie, Lian, Xiaochen, Shi, Yichun, Zhu, Peihao, Sun, Chen, Wang, Peng

