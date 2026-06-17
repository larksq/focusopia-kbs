---
doc_type: source
venue: ICRA 2026
paper_index: 129
---

# 0129. Proprioceptive Image: An Image Representation of Proprioceptive Data from Quadruped Robots for Contact Estimation Learning

## Provenance

- arXiv: http://arxiv.org/abs/2510.14612v2
- PDF: https://arxiv.org/pdf/2510.14612v2
- Authors: Gabriel Fischer Abati, João Carlos Virgolino Soares, Giulio Turrisi, Victor Barasuol, Claudio Semini
- Local PDF: not downloaded

## Linked summary

- [[summaries/0129 - Proprioceptive Image - An Image Representation of Proprioceptive Data from Quadruped Robots for Contact Estimation Learning]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/quadruped-robots|Quadruped Robots]]

## Abstract

This paper presents a novel approach for representing proprioceptive time-series data from quadruped
robots as structured two-dimensional images, enabling the use of convolutional neural networks for
learning locomotion-related tasks. The proposed method encodes temporal dynamics from multiple
proprioceptive signals, such as joint positions, IMU readings, and foot velocities, while preserving
the robot's morphological structure in the spatial arrangement of the image. This transformation
captures inter-signal correlations and gait-dependent patterns, providing a richer feature space
than direct time-series processing. We apply this concept in the problem of contact estimation, a
key capability for stable and adaptive locomotion on diverse terrains. Experimental evaluations on
both real-world datasets and simulated environments show that our image-based representation
consistently enhances prediction accuracy and generalization over conventional sequence-based
models, underscoring the potential of cross-modal encoding strategies for robotic state learning.
Our method achieves superior performance on the contact dataset, improving contact state accuracy
from 87.7% to 94.5% over the recently proposed MI-HGNN method, using a 15 times shorter window size.

