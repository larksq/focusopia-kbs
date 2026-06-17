---
doc_type: source
venue: IROS 2026
paper_index: 32
---

# 0032. MuxGel: Simultaneous Dual-Modal Visuo-Tactile Sensing via Spatially Multiplexing and Deep Reconstruction

## Provenance

- arXiv: http://arxiv.org/abs/2603.09761v1
- PDF: https://arxiv.org/pdf/2603.09761v1
- Authors: Zhixian Hu, Zhengtong Xu, Sheeraz Athar, Juan Wachs, Yu She
- Local PDF: not downloaded

## Linked summary

- [[summaries/0032 - MuxGel - Simultaneous Dual-Modal Visuo-Tactile Sensing via Spatially Multiplexing and Deep Reconstruction]]

## Concepts

- [[concepts/adaptation-deep|Adaptation Deep]]
- [[concepts/adaptation-deep-reinforcement|Adaptation Deep Reinforcement]]
- [[concepts/address-this|Address This]]
- [[concepts/adopted-representations-simultaneous|Adopted Representations Simultaneous]]

## Abstract

High-fidelity visuo-tactile sensing is important for precise robotic manipulation. However, most
vision-based tactile sensors face a fundamental trade-off: opaque coatings enable tactile sensing
but block pre-contact vision. To address this, we propose MuxGel, a spatially multiplexed sensor
that captures both external visual information and contact-induced tactile signals through a single
camera. By using a checkerboard coating pattern, MuxGel interleaves tactile-sensitive regions with
transparent windows for external vision. This design maintains standard form factors, allowing for
plug-and-play integration into GelSight-style sensors by simply replacing the gel pad. To recover
full-resolution vision and tactile signals from the multiplexed inputs, we develop a U-Net-based
reconstruction framework. Leveraging a sim-to-real pipeline, our model effectively decouples and
restores high-fidelity tactile and visual fields simultaneously. Experiments on unseen objects
demonstrate the framework's generalization and accuracy. Furthermore, we demonstrate MuxGel's
utility in grasping tasks, where dual-modality feedback facilitates both pre-contact alignment and
post-contact interaction. Results show that MuxGel enhances the perceptual capabilities of existing
vision-based tactile sensors while maintaining compatibility with their hardware stacks. Project
webpage: https://zhixianhu.github.io/muxgel/.

