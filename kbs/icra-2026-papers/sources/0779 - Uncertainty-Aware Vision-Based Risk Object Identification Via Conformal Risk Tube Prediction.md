---
doc_type: source
venue: ICRA 2026
paper_index: 779
---

# 0779. Uncertainty-Aware Vision-Based Risk Object Identification Via Conformal Risk Tube Prediction

## Provenance

- arXiv: http://arxiv.org/abs/2603.23919v1
- PDF: https://arxiv.org/pdf/2603.23919v1
- Authors: Kai-Yu Fu, Yi-Ting Chen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0779 - Uncertainty-Aware Vision-Based Risk Object Identification Via Conformal Risk Tube Prediction]]

## Concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/safety-critical|Safety Critical]]

## Abstract

We study object importance-based vision risk object identification (Vision-ROI), a key capability
for hazard detection in intelligent driving systems. Existing approaches make deterministic
decisions and ignore uncertainty, which could lead to safety-critical failures. Specifically, in
ambiguous scenarios, fixed decision thresholds may cause premature or delayed risk detection and
temporally unstable predictions, especially in complex scenes with multiple interacting risks.
Despite these challenges, current methods lack a principled framework to model risk uncertainty
jointly across space and time. We propose Conformal Risk Tube Prediction, a unified formulation that
captures spatiotemporal risk uncertainty, provides coverage guarantees for true risks, and produces
calibrated risk scores with uncertainty estimates. To conduct a systematic evaluation, we present a
new dataset and metrics probing diverse scenario configurations with multi-risk coupling effects,
which are not supported by existing datasets. We systematically analyze factors affecting
uncertainty estimation, including scenario variations, per-risk category behavior, and perception
error propagation. Our method delivers substantial improvements over prior approaches, enhancing
vision-ROI robustness and downstream performance, such as reducing nuisance braking alerts. For more
qualitative results, please visit our project webpage: https://hcis-lab.github.io/CRTP/

