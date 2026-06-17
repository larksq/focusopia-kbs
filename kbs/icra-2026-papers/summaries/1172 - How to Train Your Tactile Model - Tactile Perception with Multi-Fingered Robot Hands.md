---
doc_type: short
full_text: sources/1172 - How to Train Your Tactile Model - Tactile Perception with Multi-Fingered Robot Hands.md
---

# 1172. How to Train Your Tactile Model: Tactile Perception with Multi-Fingered Robot Hands

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** How to Train Your Tactile Model: Tactile Perception with Multi-Fingered Robot Hands
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.00744v1
- PDF: https://arxiv.org/pdf/2604.00744v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-hands|Robotic Hands]]

## Source note

- [[sources/1172 - How to Train Your Tactile Model - Tactile Perception with Multi-Fingered Robot Hands]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Christopher J. Ford, Kaichen Shi, Laura Butcher, Nathan F. Lepora, Efi Psomopoulou

