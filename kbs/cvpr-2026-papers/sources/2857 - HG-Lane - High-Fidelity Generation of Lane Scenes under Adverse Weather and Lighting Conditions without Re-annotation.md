---
doc_type: source
venue: CVPR 2026
paper_index: 2857
---

# 2857. HG-Lane: High-Fidelity Generation of Lane Scenes under Adverse Weather and Lighting Conditions without Re-annotation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_HG-Lane_High-Fidelity_Generation_of_Lane_Scenes_under_Adverse_Weather_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_HG-Lane_High-Fidelity_Generation_of_Lane_Scenes_under_Adverse_Weather_and_CVPR_2026_paper.pdf
- Authors: Zhao, Daichao, Chen, Qiupu, He, Feng, Ning, Xin, Li, Qiankun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2857 - HG-Lane - High-Fidelity Generation of Lane Scenes under Adverse Weather and Lighting Conditions without Re-annotation]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Lane detection is a crucial task in autonomous driving, which is conducive to ensuring the safe
operation of vehicles. However, current datasets like CULane and TuSimple have relatively limited
data under extreme weather conditions, such as rain, snow and fog, which makes detection models
unreliable in extreme conditions, potentially leading to serious safety-critical failures on the
road. In this direction, we propose HG-Lane, a High-fidelity Generation framework for Lane Scenes
under adverse weather and lighting conditions, without the need for re-annotation. Based on our
framework, we further propose a benchmark that includes adverse weather and lighting conditions,
with 30,000 images. Experiment results demonstrate that our method constantly and significantly
improves the performance of all the related lane detection networks. Taking the state-of-the-art
CLRNet as an example, the overall mF1 on our benchmark increases by 20.87%. The F1@50 for the
overall, normal, snow, rain, fog, night, and dusk categories increases by 19.75%, 8.63%, 38.8%,
14.96%, 26.84%, 21.5%, and 12.04%, respectively. The Code and dataset are available at
https://github.com/zdc233/HG-Lane.

