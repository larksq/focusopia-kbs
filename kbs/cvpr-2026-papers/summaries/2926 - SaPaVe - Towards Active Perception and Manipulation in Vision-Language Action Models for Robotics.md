---
doc_type: short
full_text: sources/2926 - SaPaVe - Towards Active Perception and Manipulation in Vision-Language Action Models for Robotics.md
---

# 2926. SaPaVe: Towards Active Perception and Manipulation in Vision-Language Action Models for Robotics

**Source type:** CVPR 2026 accepted paper
**Paper title:** SaPaVe: Towards Active Perception and Manipulation in Vision-Language Action Models for Robotics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_SaPaVe_Towards_Active_Perception_and_Manipulation_in_Vision-Language_Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_SaPaVe_Towards_Active_Perception_and_Manipulation_in_Vision-Language_Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Active perception and manipulation are crucial for robots to interact with complex scenes. Existing
methods struggle to unify semantic-driven perception actively with robust, viewpoint-invariant
execution accordingly. To this end, we propose SaPaVe, an end-to-end framework that jointly learns
these capabilities in a data-efficient manner. Central to our approach is a decoupling of camera and
manipulation actions, contrary to shared-action-space, and learning in a bottom-up strategy: we
first train semantic camera control on our proposed large-scale dataset, then jointly optimizes both
action types via hybrid data. To support this, we introduce ActiveViewPose-200K, comprising 200k
image-language-camera movement pairs for semantic camera movement learning, and a 3D geometry-aware
module that improves execution robustness under dynamic viewpoints. We further present
ActiveManip-Bench, the first benchmark filling the gap to evaluate active manipulation. Extensive
experiments in both simulation and real-world settings show that SaPaVe outperforms recent VLA
models such as GR00T N1 and pi0, achieving up to 31.25% higher success rates in real-world tasks.
Our results show that tightly coupled perception and execution, when trained with decoupled yet
coordinated strategies, enable efficient and generalizable active manipulation.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2926 - SaPaVe - Towards Active Perception and Manipulation in Vision-Language Action Models for Robotics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Mengzhen, Zhou, Enshen, Chi, Cheng, Han, Yi, Rong, Shanyu, Chen, Liming, Wang, Pengwei, Wang, Zhongyuan, Zhang, Shanghang

