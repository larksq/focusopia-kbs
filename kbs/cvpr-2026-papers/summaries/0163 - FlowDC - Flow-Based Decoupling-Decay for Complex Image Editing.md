---
doc_type: short
full_text: sources/0163 - FlowDC - Flow-Based Decoupling-Decay for Complex Image Editing.md
---

# 0163. FlowDC: Flow-Based Decoupling-Decay for Complex Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowDC: Flow-Based Decoupling-Decay for Complex Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_FlowDC_Flow-Based_Decoupling-Decay_for_Complex_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_FlowDC_Flow-Based_Decoupling-Decay_for_Complex_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

With the surge of pre-trained text-to-image flow matching models, text-based image editing
performance has gained remarkable improvement, especially for **simple editing** that only contains
a single editing target. However, to satisfy the exploding editing requirements, the **complex
editing** that contains multiple editing targets is posed as a more challenging task. However,
current complex editing solutions: single-round and multi-round editing are limited by long text
following and cumulative inconsistency, respectively. Thus, they struggle to strike a balance
between semantic alignment and source consistency.In this paper, we propose **FlowDC**, which
decouples the complex editing into multiple sub-editing effects and superposes them in parallel
during the editing process. Meanwhile, we observed that the velocity quantity that is orthogonal to
the editing displacement harms the source structure preserving. Thus, we decompose the velocity and
decay the orthogonal part for better source consistency.To evaluate the effectiveness of complex
editing settings, we construct a complex editing benchmark: Complex-PIE-Bench. On two benchmarks,
FlowDC shows superior results compared with existing methods. We also detail the ablations of our
module designs.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0163 - FlowDC - Flow-Based Decoupling-Decay for Complex Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Yilei, Wang, Zhen, Wang, Yanghao, Yu, Jun, Zhuang, Yueting, Xiao, Jun, Chen, Long

