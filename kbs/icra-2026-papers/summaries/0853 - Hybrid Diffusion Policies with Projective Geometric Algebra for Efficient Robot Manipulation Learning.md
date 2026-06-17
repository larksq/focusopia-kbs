---
doc_type: short
full_text: sources/0853 - Hybrid Diffusion Policies with Projective Geometric Algebra for Efficient Robot Manipulation Learning.md
---

# 0853. Hybrid Diffusion Policies with Projective Geometric Algebra for Efficient Robot Manipulation Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Hybrid Diffusion Policies with Projective Geometric Algebra for Efficient Robot Manipulation Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.05695v4
- PDF: https://arxiv.org/pdf/2507.05695v4

## Abstract-backed summary

Diffusion policies are a powerful paradigm for robot learning, but their training is often
inefficient. A key reason is that networks must relearn fundamental spatial concepts, such as
translations and rotations, from scratch for every new task. To alleviate this redundancy, we
propose embedding geometric inductive biases directly into the network architecture using Projective
Geometric Algebra (PGA). PGA provides a unified algebraic framework for representing geometric
primitives and transformations, allowing neural networks to reason about spatial structure more
effectively. In this paper, we introduce hPGA-DP, a novel hybrid diffusion policy that capitalizes
on these benefits. Our architecture leverages the Projective Geometric Algebra Transformer (P-GATr)
as a state encoder and action decoder, while employing established U-Net or Transformer-based
modules for the core denoising process. Through extensive experiments and ablation studies in both
simulated and real-world environments, we demonstrate that hPGA-DP significantly improves task
performance and training efficiency. Notably, our hybrid approach achieves substantially faster
convergence compared to both standard diffusion policies and architectures that rely solely on
P-GATr. The project website is available at:
https://apollo-lab-yale.github.io/26-ICRA-hPGA-website/.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0853 - Hybrid Diffusion Policies with Projective Geometric Algebra for Efficient Robot Manipulation Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiatao Sun, Yuxuan Wang, Shuo Yang, Yinxing Chen, Daniel Rakita

