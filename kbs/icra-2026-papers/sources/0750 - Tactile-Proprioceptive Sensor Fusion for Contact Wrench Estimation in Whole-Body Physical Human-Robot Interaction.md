---
doc_type: source
venue: ICRA 2026
paper_index: 750
---

# 0750. Tactile-Proprioceptive Sensor Fusion for Contact Wrench Estimation in Whole-Body Physical Human-Robot Interaction

## Provenance

- arXiv: http://arxiv.org/abs/2605.28412v1
- PDF: https://arxiv.org/pdf/2605.28412v1
- Authors: Junha Min, Junghyeon Ma, Jiwung Kwon, Sunggyu Bae, Joohyung Kim, Kyungseo Park
- Local PDF: not downloaded

## Linked summary

- [[summaries/0750 - Tactile-Proprioceptive Sensor Fusion for Contact Wrench Estimation in Whole-Body Physical Human-Robot Interaction]]

## Concepts

- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/whole-body|Whole Body]]

## Abstract

Direct physical guidance is a natural means of teaching and interacting with robots, and robotic
skins make a key contribution by enabling sensitive contact sensing and localization. This paper
presents a tactile-proprioceptive sensor fusion framework for natural physical human-robot
interaction. Tactile cues from pneumatic skin pads serve as contact indicators that bypass the
ambiguity between frictional residues and applied external forces, enabling highly sensitive contact
detection without explicit friction identification. We fuse these cues with motor-current-based
proprioception to reconstruct multi-axis contact forces on the robot surface. To maintain accuracy
during motion, we employ a temporal convolutional network (TCN) to mitigate friction hysteresis
during stick-slip transitions, reducing uncertainty at contact onset and yielding smooth, responsive
guidance. We validate the approach on a skin-integrated robot arm: (i) multi-axis forces are
reconstructed in stationary contacts, and (ii) simultaneous force estimation and kinesthetic
teaching are demonstrated. Results indicate improved sensitivity and responsiveness across diverse
contact conditions compared with tactile-only and proprioceptive-only baselines, supporting
tactile-proprioceptive fusion as a reliable pathway to safe, intuitive physical human-robot
interaction.

