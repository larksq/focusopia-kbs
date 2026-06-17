---
doc_type: short
full_text: sources/0444 - AeroScene - Progressive Scene Synthesis for Aerial Robotics.md
---

# 0444. AeroScene: Progressive Scene Synthesis for Aerial Robotics

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AeroScene: Progressive Scene Synthesis for Aerial Robotics
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.23224v2
- PDF: https://arxiv.org/pdf/2603.23224v2

## Abstract-backed summary

Generative models have shown substantial impact across multiple domains, their potential for scene
synthesis remains underexplored in robotics. This gap is more evident in drone simulators, where
simulation environments still rely heavily on manual efforts, which are time-consuming to create and
difficult to scale. In this work, we introduce AeroScene, a hierarchical diffusion model for
progressive 3D scene synthesis. Our approach leverages hierarchy-aware tokenization and multi-branch
feature extraction to reason across both global layouts and local details, ensuring physical
plausibility and semantic consistency. This makes AeroScene particularly suited for generating
realistic scenes for aerial robotics tasks such as navigation, landing, and perching. We demonstrate
its effectiveness through extensive experiments on our newly collected dataset and a public
benchmark, showing that AeroScene significantly outperforms prior methods. Furthermore, we use
AeroScene to generate a large-scale dataset of over 1,000 physics-ready, high fidelity 3D scenes
that can be directly integrated into NVIDIA Isaac Sim. Finally, we illustrate the utility of these
generated environments on downstream drone navigation tasks. Our code and dataset are publicly
available at aioz-ai.github.io/AeroScene/

## Key concepts

- [[concepts/have-shown|Have Shown]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/tasks-such|Tasks Such]]
- [[concepts/time-consuming|Time Consuming]]

## Source note

- [[sources/0444 - AeroScene - Progressive Scene Synthesis for Aerial Robotics]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nghia Vu, Tuong Do, Dzung Tran, Binh X. Nguyen, Hoan Nguyen, Erman Tjiputra, Quang D. Tran, Hai-Nguyen Nguyen, Anh Nguyen

