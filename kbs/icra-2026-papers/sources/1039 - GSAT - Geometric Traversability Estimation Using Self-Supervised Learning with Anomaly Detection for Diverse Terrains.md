---
doc_type: source
venue: ICRA 2026
paper_index: 1039
---

# 1039. GSAT: Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains

## Provenance

- arXiv: http://arxiv.org/abs/2603.07480v1
- PDF: https://arxiv.org/pdf/2603.07480v1
- Authors: Dongjin Cho, Miryeong Park, Juhui Lee, Geonmo Yang, Younggun Cho
- Local PDF: not downloaded

## Linked summary

- [[summaries/1039 - GSAT - Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/fundamental-challenge|Fundamental Challenge]]
- [[concepts/methods-have|Methods Have]]

## Abstract

Safe autonomous navigation requires reliable estimation of environmental traversability. Traditional
methods have relied on semantic or geometry-based approaches with human-defined thresholds, but
these methods often yield unreliable predictions due to the inherent subjectivity of human
supervision. While self-supervised approaches enable robots to learn from their own experience, they
still face a fundamental challenge: the positive-only learning problem. To address these
limitations, recent studies have employed Positive-Unlabeled (PU) learning, where the core challenge
is identifying positive samples without explicit negative supervision. In this work, we propose
GSAT, which addresses these limitations by constructing a positive hypersphere in latent space to
classify traversable regions through anomaly detection without requiring additional prototypes
(e.g., unlabeled or negative). Furthermore, our approach employs joint learning of anomaly
classification and traversability prediction to more efficiently utilize robot experience. We
comprehensively evaluate the proposed framework through ablation studies, validation on
heterogeneous real-world robotic platforms, and autonomous navigation demonstrations in simulation
environments.

