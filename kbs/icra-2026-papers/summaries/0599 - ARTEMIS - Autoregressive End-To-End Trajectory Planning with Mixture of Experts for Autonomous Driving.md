---
doc_type: short
full_text: sources/0599 - ARTEMIS - Autoregressive End-To-End Trajectory Planning with Mixture of Experts for Autonomous Driving.md
---

# 0599. ARTEMIS: Autoregressive End-To-End Trajectory Planning with Mixture of Experts for Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ARTEMIS: Autoregressive End-To-End Trajectory Planning with Mixture of Experts for Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.19580v2
- PDF: https://arxiv.org/pdf/2504.19580v2

## Abstract-backed summary

This paper presents ARTEMIS, an end-to-end autonomous driving framework that combines autoregressive
trajectory planning with Mixture-of-Experts (MoE). Traditional modular methods suffer from error
propagation, while existing end-to-end models typically employ static one-shot inference paradigms
that inadequately capture the dynamic changes of the environment. ARTEMIS takes a different method
by generating trajectory waypoints sequentially, preserves critical temporal dependencies while
dynamically routing scene-specific queries to specialized expert networks. It effectively relieves
trajectory quality degradation issues encountered when guidance information is ambiguous, and
overcomes the inherent representational limitations of singular network architectures when
processing diverse driving scenarios. Additionally, we use a lightweight batch reallocation strategy
that significantly improves the training speed of the Mixture-of-Experts model. Through experiments
on the NAVSIM dataset, ARTEMIS exhibits superior competitive performance, achieving 87.0 PDMS and
83.1 EPDMS with ResNet-34 backbone, demonstrates state-of-the-art performance on multiple metrics.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/end-end|End End]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0599 - ARTEMIS - Autoregressive End-To-End Trajectory Planning with Mixture of Experts for Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Renju Feng, Ning Xi, Duanfeng Chu, Rukang Wang, Zejian Deng, Anzheng Wang, Liping Lu, Jinxiang Wang, Yanjun Huang

