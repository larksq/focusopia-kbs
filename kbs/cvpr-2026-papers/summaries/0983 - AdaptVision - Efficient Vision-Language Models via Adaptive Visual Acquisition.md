---
doc_type: short
full_text: sources/0983 - AdaptVision - Efficient Vision-Language Models via Adaptive Visual Acquisition.md
---

# 0983. AdaptVision: Efficient Vision-Language Models via Adaptive Visual Acquisition

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaptVision: Efficient Vision-Language Models via Adaptive Visual Acquisition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_AdaptVision_Efficient_Vision-Language_Models_via_Adaptive_Visual_Acquisition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_AdaptVision_Efficient_Vision-Language_Models_via_Adaptive_Visual_Acquisition_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have achieved remarkable success in visual question answering tasks,
but their reliance on large numbers of visual tokens introduces significant computational overhead.
While existing efficient VLM approaches reduce visual tokens through fixed-ratio compression, they
operate passively and lack the ability to adapt to varying task requirements. This motivates a
fundamental question: Can VLMs autonomously determine the minimum number of visual tokens required
for each sample? Inspired by human active vision mechanisms, we introduce AdaptVision, an efficient
VLM paradigm that enables adaptive visual token acquisition through a coarse-to-fine approach. Our
model initially processes compressed visual tokens from low-resolution images and selectively
acquires additional visual information by invoking a bounding box tool to crop key regions when
necessary. We train AdaptVision using a reinforcement learning framework that carefully balances
accuracy and efficiency. Central to our approach is Decoupled Turn Policy Optimization (DTPO), which
decouples the learning objective into two components: (1) tool learning, which optimizes correct
tool utilization, and (2) accuracy improvement, which refines the generated responses to improve
answer correctness. Based on this formulation, we further decouple advantage estimation by computing
separate advantages for tokens associated with each objective. This formulation enables more
effective optimization for AdaptVision compared to vanilla GRPO. Comprehensive experiments across
multiple VQA benchmarks demonstrate that AdaptVision achieves superior performance while consuming
substantially fewer visual tokens than state-of-the-art efficient VLM methods.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0983 - AdaptVision - Efficient Vision-Language Models via Adaptive Visual Acquisition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Zichuan, Liu, Yicheng, Yang, Yang, Tao, Lvfang, Ye, Deheng

