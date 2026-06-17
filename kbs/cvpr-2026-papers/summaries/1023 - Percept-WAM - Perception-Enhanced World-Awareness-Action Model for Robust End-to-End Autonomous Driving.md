---
doc_type: short
full_text: sources/1023 - Percept-WAM - Perception-Enhanced World-Awareness-Action Model for Robust End-to-End Autonomous Driving.md
---

# 1023. Percept-WAM: Perception-Enhanced World-Awareness-Action Model for Robust End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Percept-WAM: Perception-Enhanced World-Awareness-Action Model for Robust End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Percept-WAM_Perception-Enhanced_World-Awareness-Action_Model_for_Robust_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Percept-WAM_Perception-Enhanced_World-Awareness-Action_Model_for_Robust_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous driving heavily relies on accurate and robust spatial perception. Many failures arise
from inaccuracies and instability, especially in long-tail scenarios and complex interactions.
However, current vision-language models are weak at spatial grounding and understanding, and VLA
systems built on them therefore show limited perception and localization ability.To address these
challenges, we introduce Percept-WAM, a perception-enhanced World-Awareness-Action Model that is the
first to implicitly integrate 2D/3D scene understanding abilities within a single vision-language
model (VLM).Instead of relying on QA-style spatial reasoning, Percept-WAM unifies 2D/3D perception
tasks into World-PV and World-BEV tokens, which encode both spatial coordinates and confidence.We
propose a grid-conditioned prediction mechanism for dense object perception, incorporating IoU-aware
scoring and parallel autoregressive decoding, improving stability in long-tail, far-range, and
small-object scenarios. Additionally, Percept-WAM leverages pretrained VLM parameters to retain
general intelligence (e.g., logical reasoning) and can output perception results and trajectory
control outputs directly. Experiments show that Percept-WAM matches or surpasses classical detectors
and segmenters on downstream perception benchmarks, achieving 51.7/58.9 mAP on COCO 2D detection and
nuScenes BEV 3D detection. When integrated with trajectory decoders, it further improves planning
performance on nuScenes and NAVSIM, e.g., surpassing DiffusionDrive by 2.1 in PMDS on
NAVSIM.Qualitative results further highlight its strong open-vocabulary and long-tail
generalization.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1023 - Percept-WAM - Perception-Enhanced World-Awareness-Action Model for Robust End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Jianhua, Tian, Meng, Zhu, Jiangtong, He, Fan, Zhang, Huixin, Guo, Sitong, Zhu, Dechang, Tang, Hao, Xu, Pei, Guo, Yuze, Niu, Minzhe, Zhu, Haojie, Dong, Qichao, Yan, Xuechao, Dong, Siyuan, Hou, Lu, Huang, Qingqiu, Jia, Xiaosong, Xu, Hang

