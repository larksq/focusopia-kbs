---
doc_type: source
venue: ICRA 2026
paper_index: 118
---

# 0118. Adaptor: Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization

## Provenance

- arXiv: http://arxiv.org/abs/2604.09462v1
- PDF: https://arxiv.org/pdf/2604.09462v1
- Authors: Yu Liu, Yihang Yin, Tianlv Huang, Fei Yan, Yuan Xu, Weinan Hong, Wei Han, Yue Cao, Xiangyu Chen, Zipei Fan, Xuan Song
- Local PDF: not downloaded

## Linked summary

- [[summaries/0118 - Adaptor - Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization]]

## Concepts

- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/limited-generalization|Limited Generalization]]
- [[concepts/pre-trained|Pre Trained]]

## Abstract

Assistive teleoperation enhances efficiency via shared control, yet inter-operator variability,
stemming from diverse habits and expertise, induces highly heterogeneous trajectory distributions
that undermine intent recognition stability. We present Adaptor, a few-shot framework for robust
cross-operator intent recognition. The Adaptor bridges the domain gap through two stages: (i)
preprocessing, which models intent uncertainty by synthesizing trajectory perturbations via noise
injection and performs geometry-aware keyframe extraction; and (ii) policy learning, which encodes
the processed trajectories with an Intention Expert and fuses them with the pre-trained
vision-language model context to condition an Action Expert for action generation. Experiments on
real-world and simulated benchmarks demonstrate that Adaptor achieves state-of-the-art performance,
improving success rates and efficiency over baselines. Moreover, the method exhibits low variance
across operators with varying expertise, demonstrating robust cross-operator generalization.

