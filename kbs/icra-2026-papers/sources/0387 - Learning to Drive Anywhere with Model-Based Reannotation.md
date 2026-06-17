---
doc_type: source
venue: ICRA 2026
paper_index: 387
---

# 0387. Learning to Drive Anywhere with Model-Based Reannotation

## Provenance

- arXiv: http://arxiv.org/abs/2505.05592v3
- PDF: https://arxiv.org/pdf/2505.05592v3
- Authors: Noriaki Hirose, Lydia Ignatova, Kyle Stachowicz, Catherine Glossop, Sergey Levine, Dhruv Shah
- Local PDF: not downloaded

## Linked summary

- [[summaries/0387 - Learning to Drive Anywhere with Model-Based Reannotation]]

## Concepts

- [[concepts/high-quality|High Quality]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/significant-challenge|Significant Challenge]]

## Abstract

Developing broadly generalizable visual navigation policies for robots is a significant challenge,
primarily constrained by the availability of large-scale, diverse training data. While curated
datasets collected by researchers offer high quality, their limited size restricts policy
generalization. To overcome this, we explore leveraging abundant, passively collected data sources,
including large volumes of crowd-sourced teleoperation data and unlabeled YouTube videos, despite
their potential for lower quality or missing action labels. We propose Model-Based ReAnnotation
(MBRA), a framework that utilizes a learned short-horizon, model-based expert model to relabel or
generate high-quality actions for these passive datasets. This relabeled data is then distilled into
LogoNav, a long-horizon navigation policy conditioned on visual goals or GPS waypoints. We
demonstrate that LogoNav, trained using MBRA-processed data, achieves state-of-the-art performance,
enabling robust navigation over distances exceeding 300 meters in previously unseen indoor and
outdoor environments. Our extensive real-world evaluations, conducted across a fleet of robots
(including quadrupeds) in six cities on three continents, validate the policy's ability to
generalize and navigate effectively even amidst pedestrians in crowded settings.

