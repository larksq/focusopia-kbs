---
doc_type: short
full_text: sources/3271 - Perception Characteristics Distance - Measuring Stability and Robustness of Perception System in Dynamic Conditions under a Certain Decision.md
---

# 3271. Perception Characteristics Distance: Measuring Stability and Robustness of Perception System in Dynamic Conditions under a Certain Decision Rule

**Source type:** CVPR 2026 accepted paper
**Paper title:** Perception Characteristics Distance: Measuring Stability and Robustness of Perception System in Dynamic Conditions under a Certain Decision Rule
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Perception_Characteristics_Distance_Measuring_Stability_and_Robustness_of_Perception_System_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Perception_Characteristics_Distance_Measuring_Stability_and_Robustness_of_Perception_System_CVPR_2026_paper.pdf

## Abstract-backed summary

The safety of autonomous driving systems (ADS) depends on accurate perception across distance and
driving conditions. The outputs of AI perception algorithms are stochastic, which has a major impact
on decision making and safety outcomes, including time-to-collision estimation. However, current
perception evaluation metrics do not reflect the stochastic nature of perception algorithms. We
therefore introduce the Perception Characteristics Distance (PCD), a novel metric incorporating
model output uncertainty as represented by the farthest distance at which an object can be reliably
detected. To represent a system's overall perception capability in terms of reliable detection
distance, we used the averaged PCD values across multiple detection quality and probabilistic
thresholds to produce the average PCD (aPCD). For empirical validation, we present the
SensorRainFall dataset, collected on the Virginia Smart Roads using a sensor-equipped vehicle
(cameras, radar, and LiDAR) controlled under different weather (clear and rainy) and illumination
conditions (daylight, streetlight, and night). The dataset includes ground-truth distances, bounding
boxes, and segmentation masks for target objects. Experiments with state-of-the-art models show that
aPCD captures meaningful differences across weather, daylight, and illumination conditions, which
traditional evaluation metrics fail to reflect. PCD provides an uncertainty-aware measure of
perception performance, supporting safer and more robust ADS operation, while the SensorRainFall
dataset offers a valuable benchmark for evaluation. The SensorRainFall dataset is publicly available
at https://www.kaggle.com/datasets/datadrivenwheels/sensorrainfall, and the evaluation code is
available at https://github.com/datadrivenwheels/PCD_Python

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3271 - Perception Characteristics Distance - Measuring Stability and Robustness of Perception System in Dynamic Conditions under a Certain Decision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Boyu, Shi, Liang, Lin, Zhengzhi, Xiang, Lanxin, Stowe, Loren, Guo, Feng

