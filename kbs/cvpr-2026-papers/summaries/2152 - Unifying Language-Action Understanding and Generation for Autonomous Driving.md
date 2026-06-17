---
doc_type: short
full_text: sources/2152 - Unifying Language-Action Understanding and Generation for Autonomous Driving.md
---

# 2152. Unifying Language-Action Understanding and Generation for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unifying Language-Action Understanding and Generation for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Unifying_Language-Action_Understanding_and_Generation_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Unifying_Language-Action_Understanding_and_Generation_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models are emerging as a promising paradigm for end-to-end autonomous
driving, valued for their potential to leverage world knowledge and reason about complex driving
scenes. However, existing methods suffer from two critical limitations: a persistent misalignment
between language instructions and action outputs, and the inherent inefficiency of typical
auto-regressive action generation. In this paper, we introduce LinkVLA, a novel architecture that
directly addresses these challenges to enhance both alignment and efficiency. First, we establish a
structural link by unifying language and action tokens into a shared discrete codebook, processed
within a single multi-modal model. This structurally enforces cross-modal consistency from the
ground up. Second, to create a deep semantic link, we introduce an auxiliary action understanding
objective that trains the model to generate descriptive captions from trajectories, fostering a
bidirectional language-action mapping. Finally, we replace the slow, step-by-step generation with a
two-step coarse-to-fine generation method (C2F) that efficiently decodes the action sequence, saving
86% inference time. Experiments on closed-loop driving benchmarks show consistent gains in
instruction following accuracy and driving performance, alongside reduced inference latency.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2152 - Unifying Language-Action Understanding and Generation for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xinyang, Liu, Qian, Ding, Wenjie, Yang, Zhao, Li, Wei, Liu, Chang, Li, Bailin, Zhan, Kun, Lang, Xianpeng, Chen, Wei

