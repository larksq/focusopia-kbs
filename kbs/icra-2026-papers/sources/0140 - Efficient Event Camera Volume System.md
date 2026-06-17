---
doc_type: source
venue: ICRA 2026
paper_index: 140
---

# 0140. Efficient Event Camera Volume System

## Provenance

- arXiv: http://arxiv.org/abs/2603.14738v1
- PDF: https://arxiv.org/pdf/2603.14738v1
- Authors: Juan Camilo Soto, Ian Noronha, Saru Bharti, Upinder Kaur
- Local PDF: not downloaded

## Linked summary

- [[summaries/0140 - Efficient Event Camera Volume System]]

## Concepts

- [[concepts/low-latency|Low Latency]]

## Abstract

Event cameras promise low latency and high dynamic range, yet their sparse output challenges
integration into standard robotic pipelines. We introduce \nameframew (Efficient Event Camera Volume
System), a novel framework that models event streams as continuous-time Dirac impulse trains,
enabling artifact-free compression through direct transform evaluation at event timestamps. Our key
innovation combines density-driven adaptive selection among DCT, DTFT, and DWT transforms with
transform-specific coefficient pruning strategies tailored to each domain's sparsity
characteristics. The framework eliminates temporal binning artifacts while automatically adapting
compression strategies based on real-time event density analysis. On EHPT-XC and MVSEC datasets, our
framework achieves superior reconstruction fidelity with DTFT delivering the lowest earth mover
distance. In downstream segmentation tasks, EECVS demonstrates robust generalization. Notably, our
approach demonstrates exceptional cross-dataset generalization: when evaluated with EventSAM
segmentation, EECVS achieves mean IoU 0.87 on MVSEC versus 0.44 for voxel grids at 24 channels,
while remaining competitive on EHPT-XC. Our ROS2 implementation provides real-time deployment with
DCT processing achieving 1.5 ms latency and 2.7X higher throughput than alternative transforms,
establishing the first adaptive event compression framework that maintains both computational
efficiency and superior generalization across diverse robotic scenarios.

