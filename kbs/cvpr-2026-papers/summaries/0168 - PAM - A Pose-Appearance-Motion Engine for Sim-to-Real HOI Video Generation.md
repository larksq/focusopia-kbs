---
doc_type: short
full_text: sources/0168 - PAM - A Pose-Appearance-Motion Engine for Sim-to-Real HOI Video Generation.md
---

# 0168. PAM: A Pose-Appearance-Motion Engine for Sim-to-Real HOI Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAM: A Pose-Appearance-Motion Engine for Sim-to-Real HOI Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_PAM_A_Pose-Appearance-Motion_Engine_for_Sim-to-Real_HOI_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_PAM_A_Pose-Appearance-Motion_Engine_for_Sim-to-Real_HOI_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Hand-object interaction (HOI) reconstruction and synthesis are becoming central to embodied AI and
AR/VR. Yet, despite rapid progress, existing HOI generation research remains fragmented across three
disjoint tracks: (1) pose-only synthesis that predicts MANO trajectories without producing pixels;
(2) single-image HOI generation that hallucinates appearance from masks or 2D cues but lacks
dynamics; and (3) video generation methods that require both the entire pose sequence and the
ground-truth first frame as inputs, preventing true sim-to-real deployment. Inspired by the
philosophy of previous work, we think that HOI generation requires a unified engine that brings
together pose, appearance, and motion within one coherent framework. Thus we introduce PAM: a
Pose-Appearance-Motion Engine for controllable HOI video generation. The performance of our engine
is validated by: (1) On DexYCB, we obtain an FVD of 29.13 (vs. 38.83 for InterDyn), and MPJPE of
19.37 mm (vs. 30.05 mm for CosHand), while generating higher-resolution 480x720 videos compared to
256x256/256x384 baselines. (2) On OAKINK2, our full multi-condition model improves FVD from 68.76 -
46.31. (3) An ablation over input conditions on DexYCB shows that combining depth, segmentation, and
keypoints consistently yields the best results. (4) For a downstream hand pose estimation task using
SimpleHand, augmenting training with 3,400 synthetic videos (207k frames) allows a model trained on
only 50% of the real data plus our synthetic data to match the 100% real baseline.

## Key concepts

- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0168 - PAM - A Pose-Appearance-Motion Engine for Sim-to-Real HOI Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Mingju, Yang, Kaisen, Gao, Huan-ang, Li, Bohan, Ding, Ao, Li, Wenyi, Yu, Yangcheng, Liu, Jinkun, Xu, Shaocong, Niu, Yike, Chi, Haohan, Chen, Hao, Tang, Hao, Zhang, Yu, Yi, Li, Zhao, Hao

