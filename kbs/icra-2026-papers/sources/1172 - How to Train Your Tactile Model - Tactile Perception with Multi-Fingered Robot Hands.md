---
doc_type: source
venue: ICRA 2026
paper_index: 1172
---

# 1172. How to Train Your Tactile Model: Tactile Perception with Multi-Fingered Robot Hands

## Provenance

- arXiv: http://arxiv.org/abs/2604.00744v1
- PDF: https://arxiv.org/pdf/2604.00744v1
- Authors: Christopher J. Ford, Kaichen Shi, Laura Butcher, Nathan F. Lepora, Efi Psomopoulou
- Local PDF: not downloaded

## Linked summary

- [[summaries/1172 - How to Train Your Tactile Model - Tactile Perception with Multi-Fingered Robot Hands]]

## Concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-hands|Robotic Hands]]

## Abstract

Rapid deployment of new tactile sensors is essential for scalable robotic manipulation, especially
in multi-fingered hands equipped with vision-based tactile sensors. However, current methods for
inferring contact properties rely heavily on convolutional neural networks (CNNs), which, while
effective on known sensors, require large, sensor-specific datasets. Furthermore, they require
retraining for each new sensor due to differences in lens properties, illumination, and sensor wear.
Here we introduce TacViT, a novel tactile perception model based on Vision Transformers, designed to
generalize on new sensor data. TacViT leverages global self-attention mechanisms to extract robust
features from tactile images, enabling accurate contact property inference even on previously unseen
sensors. This capability significantly reduces the need for data collection and retraining,
accelerating the deployment of new sensors. We evaluate TacViT on sensors for a five-fingered robot
hand and demonstrate its superior generalization performance compared to CNNs. Our results highlight
TacViTs potential to make tactile sensing more scalable and practical for real-world robotic
applications.

