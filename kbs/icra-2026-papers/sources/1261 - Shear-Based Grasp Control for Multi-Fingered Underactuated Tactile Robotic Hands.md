---
doc_type: source
venue: ICRA 2026
paper_index: 1261
---

# 1261. Shear-Based Grasp Control for Multi-Fingered Underactuated Tactile Robotic Hands

## Provenance

- arXiv: http://arxiv.org/abs/2503.17501v1
- PDF: https://arxiv.org/pdf/2503.17501v1
- Authors: Christopher J. Ford, Haoran Li, Manuel G. Catalano, Matteo Bianchi, Efi Psomopoulou, Nathan F. Lepora
- Local PDF: not downloaded

## Linked summary

- [[summaries/1261 - Shear-Based Grasp Control for Multi-Fingered Underactuated Tactile Robotic Hands]]

## Concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/precise-control|Precise Control]]
- [[concepts/robotic-hands|Robotic Hands]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

This paper presents a shear-based control scheme for grasping and manipulating delicate objects with
a Pisa/IIT anthropomorphic SoftHand equipped with soft biomimetic tactile sensors on all five
fingertips. These `microTac' tactile sensors are miniature versions of the TacTip vision-based
tactile sensor, and can extract precise contact geometry and force information at each fingertip for
use as feedback into a controller to modulate the grasp while a held object is manipulated. Using a
parallel processing pipeline, we asynchronously capture tactile images and predict contact pose and
force from multiple tactile sensors. Consistent pose and force models across all sensors are
developed using supervised deep learning with transfer learning techniques. We then develop a grasp
control framework that uses contact force feedback from all fingertip sensors simultaneously,
allowing the hand to safely handle delicate objects even under external disturbances. This control
framework is applied to several grasp-manipulation experiments: first, retaining a flexible cup in a
grasp without crushing it under changes in object weight; second, a pouring task where the center of
mass of the cup changes dynamically; and third, a tactile-driven leader-follower task where a human
guides a held object. These manipulation tasks demonstrate more human-like dexterity with
underactuated robotic hands by using fast reflexive control from tactile sensing.

