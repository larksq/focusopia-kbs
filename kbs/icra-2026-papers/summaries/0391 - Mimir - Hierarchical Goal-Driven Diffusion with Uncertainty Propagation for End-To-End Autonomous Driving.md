---
doc_type: short
full_text: sources/0391 - Mimir - Hierarchical Goal-Driven Diffusion with Uncertainty Propagation for End-To-End Autonomous Driving.md
---

# 0391. Mimir: Hierarchical Goal-Driven Diffusion with Uncertainty Propagation for End-To-End Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Mimir: Hierarchical Goal-Driven Diffusion with Uncertainty Propagation for End-To-End Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.07130v1
- PDF: https://arxiv.org/pdf/2512.07130v1

## Abstract-backed summary

End-to-end autonomous driving has emerged as a pivotal direction in the field of autonomous systems.
Recent works have demonstrated impressive performance by incorporating high-level guidance signals
to steer low-level trajectory planners. However, their potential is often constrained by inaccurate
high-level guidance and the computational overhead of complex guidance modules. To address these
limitations, we propose Mimir, a novel hierarchical dual-system framework capable of generating
robust trajectories relying on goal points with uncertainty estimation: (1) Unlike previous
approaches that deterministically model, we estimate goal point uncertainty with a Laplace
distribution to enhance robustness; (2) To overcome the slow inference speed of the guidance system,
we introduce a multi-rate guidance mechanism that predicts extended goal points in advance.
Validated on challenging Navhard and Navtest benchmarks, Mimir surpasses previous state-of-the-art
methods with a 20% improvement in the driving score EPDMS, while achieving 1.6 times improvement in
high-level module inference speed without compromising accuracy. The code and models will be
released soon to promote reproducibility and further development. The code is available at
https://github.com/ZebinX/Mimir-Uncertainty-Driving

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/end-end|End End]]

## Source note

- [[sources/0391 - Mimir - Hierarchical Goal-Driven Diffusion with Uncertainty Propagation for End-To-End Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zebin Xing, Yupeng Zheng, Qichao Zhang, Zhixing Ding, Pengxuan Yang, Songen Gu, Zhongpu Xia, Dongbin Zhao

