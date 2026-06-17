---
doc_type: short
full_text: sources/2443 - Steering Where to Diffuse - Generative Modeling of Phenotypic Response Simulation with Steered Diffusion Bridge.md
---

# 2443. Steering Where to Diffuse: Generative Modeling of Phenotypic Response Simulation with Steered Diffusion Bridge

**Source type:** CVPR 2026 accepted paper
**Paper title:** Steering Where to Diffuse: Generative Modeling of Phenotypic Response Simulation with Steered Diffusion Bridge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Steering_Where_to_Diffuse_Generative_Modeling_of_Phenotypic_Response_Simulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Steering_Where_to_Diffuse_Generative_Modeling_of_Phenotypic_Response_Simulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Simulation of cellular morphology change has long been a fundamental task in quantitative biology
and high-throughput screening, with the potential to accelerate therapeutic development and
elucidate disease mechanisms beyond empirical clinical practice. However, the vast perturbation
space poses challenges to the discriminative formulation, and existing generative approaches tend to
concentrate on the same trajectory subspace, making their generated paths prone to drift. In this
paper, we propose a novel Steered Diffusion Bridge approach, named SimuSDB, to define deterministic
probabilistic trajectories between two distinct state domains for cell response generation. We first
extend the diffusion bridge paradigm to maintain stochasticity and diversity in interpolation
trajectories by introducing Brownian bridges. Then, SimuSDB generates cell morphologies that comply
with phenotypic constraints, while allowing the latter to explicitly guide the generative process.
For the inference stage, we formalize the rule-guided sample generation task as an optimal control
problem within a stochastic dynamical system. This way, the generative model can achieve
analytically tractable optimal control strategies and steered generation without collapsing toward
the trajectory of the same data subspace. Comprehensive experiments demonstrate the superior
performance of SimuSDB across various applications, including chemical perturbation and genetic
perturbation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2443 - Steering Where to Diffuse - Generative Modeling of Phenotypic Response Simulation with Steered Diffusion Bridge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Rongchao, Li, Chengxin, Lou, Yiwei, Shi, Yuling, Wang, Hanpin, Huang, Yu

