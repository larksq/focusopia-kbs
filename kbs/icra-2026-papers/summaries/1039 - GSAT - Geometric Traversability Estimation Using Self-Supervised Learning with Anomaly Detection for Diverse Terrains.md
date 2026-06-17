---
doc_type: short
full_text: sources/1039 - GSAT - Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains.md
---

# 1039. GSAT: Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GSAT: Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07480v1
- PDF: https://arxiv.org/pdf/2603.07480v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/fundamental-challenge|Fundamental Challenge]]
- [[concepts/methods-have|Methods Have]]

## Source note

- [[sources/1039 - GSAT - Geometric Traversability Estimation Using Self-Supervised Learning with Anomaly Detection for Diverse Terrains]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dongjin Cho, Miryeong Park, Juhui Lee, Geonmo Yang, Younggun Cho

