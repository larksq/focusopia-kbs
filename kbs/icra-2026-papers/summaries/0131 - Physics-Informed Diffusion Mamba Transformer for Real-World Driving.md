---
doc_type: short
full_text: sources/0131 - Physics-Informed Diffusion Mamba Transformer for Real-World Driving.md
---

# 0131. Physics-Informed Diffusion Mamba Transformer for Real-World Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Physics-Informed Diffusion Mamba Transformer for Real-World Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.00808v1
- PDF: https://arxiv.org/pdf/2602.00808v1

## Abstract-backed summary

Autonomous driving systems demand trajectory planners that not only model the inherent uncertainty
of future motions but also respect complex temporal dependencies and underlying physical laws. While
diffusion-based generative models excel at capturing multi-modal distributions, they often fail to
incorporate long-term sequential contexts and domain-specific physical priors. In this work, we
bridge these gaps with two key innovations. First, we introduce a Diffusion Mamba Transformer
architecture that embeds mamba and attention into the diffusion process, enabling more effective
aggregation of sequential input contexts from sensor streams and past motion histories. Second, we
design a Port-Hamiltonian Neural Network module that seamlessly integrates energy-based physical
constraints into the diffusion model, thereby enhancing trajectory predictions with both consistency
and interpretability. Extensive evaluations on standard autonomous driving benchmarks demonstrate
that our unified framework significantly outperforms state-of-the-art baselines in predictive
accuracy, physical plausibility, and robustness, thereby advancing safe and reliable motion
planning.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/long-term|Long Term]]
- [[concepts/physics-informed|Physics Informed]]

## Source note

- [[sources/0131 - Physics-Informed Diffusion Mamba Transformer for Real-World Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hang Zhou, Qiang Zhang, Peiran Liu, Yihao Qin, Zhaoxu Yan, Yiding Ji

