---
doc_type: short
full_text: sources/0918 - CUBic - Coordinated Unified Bimanual Perception and Control Framework.md
---

# 0918. CUBic: Coordinated Unified Bimanual Perception and Control Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** CUBic: Coordinated Unified Bimanual Perception and Control Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CUBic_Coordinated_Unified_Bimanual_Perception_and_Control_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CUBic_Coordinated_Unified_Bimanual_Perception_and_Control_Framework_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in visuomotor policy learning have enabled robots to perform control directly from
visual inputs. Yet, extending such end-to-end learning from single-arm to bimanual manipulation
remains challenging due to the need for both independent perception and coordinated interaction
between arms. Existing methods typically favor one side--either decoupling the two arms to avoid
interference or enforcing strong cross-arm coupling for coordination--thus lacking a unified
treatment. We propose CUBic, a Coordinated and Unified framework for Bimanual perception and control
that reformulates bimanual coordination as a unified perceptual modeling problem. CUBic learns a
shared tokenized representation bridging perception and control, where independence and coordination
emerge intrinsically from structure rather than from hand-crafted coupling. Our approach integrates
three components: unidirectional perception aggregation, bidirectional perception coordination
through two codebooks with shared mapping, and a unified perception-to-control diffusion policy.
Extensive experiments on the RoboTwin benchmark show that CUBic consistently surpasses standard
baselines, achieving marked improvements in coordination accuracy and task success rates over
state-of-the-art visuomotor baselines.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]

## Source note

- [[sources/0918 - CUBic - Coordinated Unified Bimanual Perception and Control Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xingyu, Ding, Pengxiang, Xu, Jingkai, Wang, Donglin, Fan, Zhaoxin

