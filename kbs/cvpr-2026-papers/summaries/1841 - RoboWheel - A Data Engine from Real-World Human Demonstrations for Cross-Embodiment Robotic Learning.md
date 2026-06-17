---
doc_type: short
full_text: sources/1841 - RoboWheel - A Data Engine from Real-World Human Demonstrations for Cross-Embodiment Robotic Learning.md
---

# 1841. RoboWheel: A Data Engine from Real-World Human Demonstrations for Cross-Embodiment Robotic Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** RoboWheel: A Data Engine from Real-World Human Demonstrations for Cross-Embodiment Robotic Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RoboWheel_A_Data_Engine_from_Real-World_Human_Demonstrations_for_Cross-Embodiment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RoboWheel_A_Data_Engine_from_Real-World_Human_Demonstrations_for_Cross-Embodiment_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Robowheel, a data engine that converts human hand-object interaction (HOI) videos into
training-ready supervision for cross-morphology robotic learning. From monocular RGB/RGB-D inputs,
we perform high-precision HOI reconstruction and enforce physical plausibility via a reinforcement
learning (RL) optimizer that refines hand-object relative poses under contact and penetration
constraints. The reconstructed, contact-rich trajectories are then retargeted to cross-embodiments,
robot arms with simple end-effectors, dexterous hands, and humanoids, yielding executable actions
and rollouts. To scale coverage, we build a simulation-augmented framework on Isaac Sim with diverse
domain randomization (embodiments, trajectories, object retrieval, background textures, hand motion
mirroring), which enriches the distributions of trajectories and observations while preserving
spatial relationships and physical plausibility. The entire data pipeline forms an end-to-end
pipeline from video - reconstruction - retargeting - augmentation - data acquisition.We validate the
data on mainstream vision-language-action (VLA) and imitation learning architectures, demonstrating
that trajectories produced by our pipeline are as stable as those from teleoperation and yield
comparable continual performance gains. To our knowledge, this provides the first quantitative
evidence that HOI modalities can serve as effective supervision for robotic learning. Compared with
teleoperation, Robowheel is lightweight: a single monocular RGB(D) camera is sufficient to extract a
universal, embodiment-agnostic motion representation that could be flexibly retargeted across
embodiments. We further assemble a large-scale multimodal dataset combining multi-camera captures,
monocular videos, and public HOI corpora for training and evaluating embodied models.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1841 - RoboWheel - A Data Engine from Real-World Human Demonstrations for Cross-Embodiment Robotic Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yuhong, Gao, Zihan, Li, Shengpeng, Chen, Ling-Hao, Liu, Kaisheng, Cheng, Runqing, Lin, Xiao, Liu, Junjia, Li, Zhuoheng, Feng, Jingyi, He, Ziyan, Lin, Jintian, Huang, Zheyan, Liu, Zhifang, Wang, Haoqian

