---
doc_type: short
full_text: sources/1105 - ActiveVLA - Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation.md
---

# 1105. ActiveVLA: Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ActiveVLA: Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ActiveVLA_Injecting_Active_Perception_into_Vision-Language-Action_Models_for_Precise_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ActiveVLA_Injecting_Active_Perception_into_Vision-Language-Action_Models_for_Precise_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in robot manipulation have leveraged pre-trained vision-language models (VLMs) and
explored integrating 3D spatial signals into these models for effective action prediction, giving
rise to the promising vision-language-action (VLA) paradigm. However, most existing approaches
overlook the importance of active perception: they typically rely on static, wrist-mounted cameras
that provide an end-effector-centric viewpoint. As a result, these models are unable to adaptively
select optimal viewpoints or resolutions during task execution, which significantly limits their
performance in long-horizon tasks and fine-grained manipulation scenarios. To address these
limitations, we propose ActiveVLA, a novel vision-language-action framework that empowers robots
with active perception capabilities for high-precision, fine-grained manipulation. ActiveVLA adopts
a coarse-to-fine paradigm, dividing the process into two stages:(1) Critical region localization.
ActiveVLA projects 3D inputs onto multi-view 2D projections, identifies critical 3D regions, and
supports dynamic spatial awareness.(2) Active perception optimization. Drawing on the localized
critical regions, ActiveVLA uses an active view selection strategy to choose optimal viewpoints.
These viewpoints aim to maximize amodal relevance and diversity while minimizing occlusions.
Additionally, ActiveVLA applies a 3D zoom-in to improve resolution in key areas. Together, these
steps enable finer-grained active perception for precise manipulation.Extensive experiments
demonstrate that ActiveVLA achieves precise 3D manipulation and outperforms state-of-the-art
baselines on three simulation benchmarks. Moreover, ActiveVLA transfers seamlessly to real-world
scenarios, enabling robots to learn high-precision tasks in complex environments.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1105 - ActiveVLA - Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhenyang, Gu, Yongchong, Wang, Yikai, Xue, Xiangyang, Fu, Yanwei

