---
doc_type: short
full_text: sources/3049 - EditCtrl - Disentangled Local and Global Control for Real-Time Generative Video Editing.md
---

# 3049. EditCtrl: Disentangled Local and Global Control for Real-Time Generative Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** EditCtrl: Disentangled Local and Global Control for Real-Time Generative Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Litman_EditCtrl_Disentangled_Local_and_Global_Control_for_Real-Time_Generative_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Litman_EditCtrl_Disentangled_Local_and_Global_Control_for_Real-Time_Generative_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

High-fidelity generative video editing has seen significant quality improvements by leveraging
pre-trained video foundation models. However, their computational cost is a major bottleneck, as
they are often designed to inefficiently process the full video context regardless of the inpainting
mask's size, even for sparse, localized edits. In this paper, we introduce EditCtrl, an efficient
video inpainting control framework that focuses computation only where it is needed. Our approach
features a novel local video context module that operates solely on masked tokens, yielding a
computational cost proportional to the edit size. This local-first generation is then guided by a
lightweight temporal global context embedder that ensures video-wide context consistency with
minimal overhead. Not only is EditCtrl 10xmore compute efficient than state-of-the-art generative
editing methods, it even improves editing quality compared to methods designed with full-attention.
Finally, we showcase how EditCtrl unlocks new capabilities, including multi-region editing with text
prompts and real-time autoregressive content propagation.

## Key concepts

- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3049 - EditCtrl - Disentangled Local and Global Control for Real-Time Generative Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Litman, Yehonathan, Liu, Shikun, Seyb, Dario, Milef, Nicholas, Zhou, Yang, Marshall, Carl, Tulsiani, Shubham, Leak, Caleb

