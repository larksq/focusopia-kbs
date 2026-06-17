---
doc_type: source
venue: ICRA 2026
paper_index: 1165
---

# 1165. Instrumentation for Imitation Learning: Enhancing Training Datasets for Clothes Hanger Insertion

## Provenance

- arXiv: http://arxiv.org/abs/2605.23847v1
- PDF: https://arxiv.org/pdf/2605.23847v1
- Authors: Remko Proesmans, Thomas Lips, Francis wyffels
- Local PDF: not downloaded

## Linked summary

- [[summaries/1165 - Instrumentation for Imitation Learning - Enhancing Training Datasets for Clothes Hanger Insertion]]

## Concepts

- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Large behaviour models have transformed the field of robotic manipulation, but prohibitive data
requirements have thus far prevented a revolution similar to vision language models. We believe that
instrumentation, i.e. sensor integration in objects, can provide invaluable state information and
enable efficient learning for robotic manipulation. In this paper, we present instrumented imitation
learning of clothes hanger insertion. Using 180 teleoperated demonstrations, we train diffusion
policies with and without access to instrumentation data. Results show that policies leveraging
instrumentation outperform vision-only counterparts by 14-25 %pt and exhibit greater task awareness.
Crucially, a black-box imitation learning policy learns to prioritise instrumentation signals
without explicit guidance. In addition, enhancing the teleoperation dataset with rollouts from an
instrumented expert policy, enables a vision-only student policy to achieve performance comparable
to the instrumented expert, thereby surpassing the original vision-only policy. These findings
establish instrumentation as a promising strategy to enhance imitation learning for robotic
manipulation. Datasets are available on Zenodo.

