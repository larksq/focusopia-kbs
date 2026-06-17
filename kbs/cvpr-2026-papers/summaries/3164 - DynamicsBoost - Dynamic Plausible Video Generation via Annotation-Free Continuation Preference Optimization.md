---
doc_type: short
full_text: sources/3164 - DynamicsBoost - Dynamic Plausible Video Generation via Annotation-Free Continuation Preference Optimization.md
---

# 3164. DynamicsBoost: Dynamic Plausible Video Generation via Annotation-Free Continuation Preference Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** DynamicsBoost: Dynamic Plausible Video Generation via Annotation-Free Continuation Preference Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DynamicsBoost_Dynamic_Plausible_Video_Generation_via_Annotation-Free_Continuation_Preference_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DynamicsBoost_Dynamic_Plausible_Video_Generation_via_Annotation-Free_Continuation_Preference_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite significant progress in text-to-video generation, current models still suffer from
unrealistic dynamics, temporal inconsistency, and unstable semantic alignment. Existing preference
alignment approaches rely on costly and often ambiguous human or VLM-based video preference
annotation, which has become a major bottleneck for scaling data. To address this challenge, we
propose an annotation-free preference alignment method that constructs accurate preference pairs
through video continuation.We extend a pretrained video generation model into a continuation model
and apply continuation with different amounts of reference frames while keeping the total video
length fixed. As generated segments are inferior to ground-truth frames and and fixed-length
continuations conditioned on more reference frames contain less generated content, they exhibit
higher fidelity than those with fewer references, naturally inducing a preference order.We further
introduce Asymmetrical DPO, which computes preference loss on all continuation regions except the
shared prefix conditioning frames and normalizes it by their length, preventing spurious preference
signals from leaking into the conditioned portion.Experiments across multiple benchmarks show that
our method delivers significant improvements in dynamics realism, temporal coherence, and semantic
alignment over existing DPO-based approaches, while fully eliminating the need for human preference
labeling or auxiliary reward models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3164 - DynamicsBoost - Dynamic Plausible Video Generation via Annotation-Free Continuation Preference Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiaxing, Wang, Jiepeng, Gao, Junyao, Liu, Yang, Li, Eric, An, Bo, Guo, Hao-Xiang

