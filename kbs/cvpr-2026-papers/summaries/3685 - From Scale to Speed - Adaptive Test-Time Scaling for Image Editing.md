---
doc_type: short
full_text: sources/3685 - From Scale to Speed - Adaptive Test-Time Scaling for Image Editing.md
---

# 3685. From Scale to Speed: Adaptive Test-Time Scaling for Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Scale to Speed: Adaptive Test-Time Scaling for Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qu_From_Scale_to_Speed_Adaptive_Test-Time_Scaling_for_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_From_Scale_to_Speed_Adaptive_Test-Time_Scaling_for_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Image Chain-of-Thought (Image-CoT) is a test-time scaling paradigm that improves image generation by
extending inference time. Most Image-CoT methods focus on text-to-image (T2I) generation. Unlike T2I
generation, image editing is goal-directed: the solution space is constrained by the source image
and instruction. This mismatch causes three challenges when applying Image-CoT to editing:
inefficient resource allocation with fixed sampling budgets, unreliable early-stage verification
using general MLLM scores, and redundant edited results from large-scale sampling. To address this,
we propose ADaptive Edit-CoT (ADE-CoT), an on-demand test-time scaling framework to enhance editing
efficiency and performance. It incorporates three key strategies: (1) a difficulty-aware resource
allocation that assigns dynamic budgets based on estimated edit difficulty; (2) edit-specific
verification in early pruning that uses region localization and caption consistency to select
promising candidates; and (3) depth-first opportunistic stopping, guided by an instance-specific
verifier, that terminates when intent-aligned results are found. Extensive experiments on three SOTA
editing models (Step1X-Edit, BAGEL, FLUX.1 Kontext) across three benchmarks show that ADE-CoT
achieves superior performance-efficiency trade-offs. With comparable sampling budgets, ADE-CoT
obtains better performance with more than 2x speedup over Best-of-N.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3685 - From Scale to Speed - Adaptive Test-Time Scaling for Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qu, Xiangyan, Yuan, Zhenlong, Tang, Jing, Chen, Rui, Tang, Datao, Yu, Meng, Sun, Lei, Bai, Yancheng, Chu, Xiangxiang, Gou, Gaopeng, Xiong, Gang, Cai, Yujun

