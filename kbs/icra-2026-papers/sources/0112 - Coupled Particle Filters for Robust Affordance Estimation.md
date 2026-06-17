---
doc_type: source
venue: ICRA 2026
paper_index: 112
---

# 0112. Coupled Particle Filters for Robust Affordance Estimation

## Provenance

- arXiv: http://arxiv.org/abs/2603.15223v1
- PDF: https://arxiv.org/pdf/2603.15223v1
- Authors: Patrick Lowin, Vito Mengers, Oliver Brock
- Local PDF: not downloaded

## Linked summary

- [[summaries/0112 - Coupled Particle Filters for Robust Affordance Estimation]]

## Concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/low-light|Low Light]]
- [[concepts/pose-estimation|Pose Estimation]]

## Abstract

Robotic affordance estimation is challenging due to visual, geometric, and semantic ambiguities in
sensory input. We propose a method that disambiguates these signals using two coupled recursive
estimators for sub-aspects of affordances: graspable and movable regions. Each estimator encodes
property-specific regularities to reduce uncertainty, while their coupling enables bidirectional
information exchange that focuses attention on regions where both agree, i.e., affordances.
Evaluated on a real-world dataset, our method outperforms three recent affordance estimators
(Where2Act, Hands-as-Probes, and HRP) by 308%, 245%, and 257% in precision, and remains robust under
challenging conditions such as low light or cluttered environments. Furthermore, our method achieves
a 70% success rate in our real-world evaluation. These results demonstrate that coupling
complementary estimators yields precise, robust, and embodiment-appropriate affordance predictions.

