---
doc_type: short
full_text: sources/2960 - Plenoptic Video Generation.md
---

# 2960. Plenoptic Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Plenoptic Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_Plenoptic_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_Plenoptic_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Camera-controlled generative video re-rendering methods, such as ReCamMaster, have achieved
remarkable progress. However, despite their success in single-view setting, these works often
struggle to maintain consistency across multi-view scenarios. Ensuring spatio-temporal coherence in
hallucinated regions remains challenging due to the inherent stochasticity of generative models. To
address it, we introduce PlenopticDreamer, a framework that synchronizes generative hallucinations
to maintain spatio-temporal memory. The core idea is to train a multi-in-single-out
video-conditioned model in an autoregressive manner, aided by a camera-guided video retrieval
strategy that adaptively selects salient videos from previous generations as conditional inputs. In
addition, Our training incorporates progressive context-scaling to improve convergence,
self-conditioning to enhance robustness against long-range visual degradation caused by error
accumulation, and a long-video conditioning mechanism to support extended video generation.
Extensive experiments on the Basic and Agibot benchmarks demonstrate that PlenopticDreamer achieves
state-of-the-art video re-rendering, delivering superior view synchronization, high-fidelity
visuals, accurate camera estimation, and diverse view transformations (e.g., third-person -
third-person, and head-view - gripper-view in robotic manipulation).

## Key concepts

- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/2960 - Plenoptic Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Xiao, Tang, Shitao, Shi, Min, Liu, Xian, Gu, Jinwei, Liu, Ming-Yu, Lin, Dahua, Lin, Chen-Hsuan

