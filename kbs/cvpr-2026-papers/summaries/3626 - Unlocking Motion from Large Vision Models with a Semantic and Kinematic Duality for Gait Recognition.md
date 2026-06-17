---
doc_type: short
full_text: sources/3626 - Unlocking Motion from Large Vision Models with a Semantic and Kinematic Duality for Gait Recognition.md
---

# 3626. Unlocking Motion from Large Vision Models with a Semantic and Kinematic Duality for Gait Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking Motion from Large Vision Models with a Semantic and Kinematic Duality for Gait Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Unlocking_Motion_from_Large_Vision_Models_with_a_Semantic_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Unlocking_Motion_from_Large_Vision_Models_with_a_Semantic_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing set-based gait recognition methods achieve remarkable performance by capturing global
semantic context.However, their order-invariant nature prevents them from modeling the fine-grained
kinematic patterns that unfold over time.To unify the global and process-level representations, we
propose GaitMax, a framework that captures both semantic context and kinematic motion.GaitMax
leverages attention-based spatiotemporal modeling to dynamically represent detailed part-level
trajectories.While this detailed representation is more powerful, it also captures more nuisance
factors (e.g., clothing, viewpoint), leading to potential shortcuts.To mitigate this, we introduce
CDLoss, a Conditional Decorrelation Loss that explicitly disentangles the gait embeddings from
nuisance factors using vision-language supervision.This loss requires high-quality nuisance
descriptions. We therefore construct GCaption, a new resource that provides natural language
annotations for multiple gait datasets, moving beyond simple categorical labels. GCaption not only
enables CDLoss but also serves as a foundation for future context-aware gait analysis.The
superiority of GaitMax is validated through extensive experiments on multiple large-scale gait
benchmarks. Models, code, and resources will be released upon publication.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3626 - Unlocking Motion from Large Vision Models with a Semantic and Kinematic Duality for Gait Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zhanbo, Ye, Dingqiang, Liu, Xiaoming, Kong, Yu

