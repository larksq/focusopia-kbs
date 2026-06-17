---
doc_type: short
full_text: sources/0118 - Adaptor - Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization.md
---

# 0118. Adaptor: Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Adaptor: Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.09462v1
- PDF: https://arxiv.org/pdf/2604.09462v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/limited-generalization|Limited Generalization]]
- [[concepts/pre-trained|Pre Trained]]

## Source note

- [[sources/0118 - Adaptor - Advancing Assistive Teleoperation with Few-Shot Learning and Cross-Operator Generalization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yu Liu, Yihang Yin, Tianlv Huang, Fei Yan, Yuan Xu, Weinan Hong, Wei Han, Yue Cao, Xiangyu Chen, Zipei Fan, Xuan Song

