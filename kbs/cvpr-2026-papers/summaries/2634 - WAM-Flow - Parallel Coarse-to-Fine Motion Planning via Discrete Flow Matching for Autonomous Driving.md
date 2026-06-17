---
doc_type: short
full_text: sources/2634 - WAM-Flow - Parallel Coarse-to-Fine Motion Planning via Discrete Flow Matching for Autonomous Driving.md
---

# 2634. WAM-Flow: Parallel Coarse-to-Fine Motion Planning via Discrete Flow Matching for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** WAM-Flow: Parallel Coarse-to-Fine Motion Planning via Discrete Flow Matching for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_WAM-Flow_Parallel_Coarse-to-Fine_Motion_Planning_via_Discrete_Flow_Matching_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_WAM-Flow_Parallel_Coarse-to-Fine_Motion_Planning_via_Discrete_Flow_Matching_for_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce WAM-Flow, a vision-language-action (VLA) model that casts ego-trajectory planning as
discrete flow matching over a structured token space. In contrast to autoregressive decoders,
WAM-Flow performs fully parallel, bidirectional denoising, enabling coarse-to-fine refinement with a
tunable compute-accuracy trade-off. Specifically, the approach combines a metric-aligned numerical
tokenizer that preserves scalar geometry via triplet-margin learning, a geometry-aware flow
objective and a simulator-guided GRPO alignment that integrates safety, ego progress, and comfort
rewards while retaining parallel generation. A multi-stage adaptation converts a pre-trained
auto-regressive backbone (Janus-1.5B) from causal decoding to non-causal flow model and strengthens
road-scene competence through continued multimodal pretraining. Thanks to the inherent nature of
consistency model training and parallel decoding inference, WAM-Flow achieves superior closed-loop
performance against autoregressive and diffusion-based VLA baselines, with 1-step inference
attaining 88.7 PDMS and 5-step inference reaching 90.3 PDMS on NAVSIM v1 benchmark. These results
establish discrete flow matching as a new promising paradigm for end-to-end autonomous driving.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2634 - WAM-Flow - Parallel Coarse-to-Fine Motion Planning via Discrete Flow Matching for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yifang, Cui, Jiahao, Zhu, Zhihao, Shang, Hanlin, Luan, Shan, Xu, Mingwang, Cai, Feipeng, Zhang, Neng, Li, Yaoyi, Cai, Jia, Zhu, Siyu

