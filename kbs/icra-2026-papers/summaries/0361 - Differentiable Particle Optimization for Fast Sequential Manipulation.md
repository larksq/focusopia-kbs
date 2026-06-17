---
doc_type: short
full_text: sources/0361 - Differentiable Particle Optimization for Fast Sequential Manipulation.md
---

# 0361. Differentiable Particle Optimization for Fast Sequential Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Differentiable Particle Optimization for Fast Sequential Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07674v2
- PDF: https://arxiv.org/pdf/2510.07674v2

## Abstract-backed summary

Sequential robot manipulation tasks require finding collision-free trajectories that satisfy
geometric constraints across multiple object interactions in potentially high-dimensional
configuration spaces. Solving these problems in real-time and at large scales has remained out of
reach due to computational requirements. Recently, GPU-based acceleration has shown promising
results, but prior methods achieve limited performance due to CPU-GPU data transfer overhead and
complex logic that prevents full hardware utilization. To this end, we present SPaSM (Sampling
Particle optimization for Sequential Manipulation), a fully GPU-parallelized framework that compiles
constraint evaluation, sampling, and gradient-based optimization into optimized CUDA kernels for
end-to-end trajectory optimization without CPU coordination. The method consists of a two-stage
particle optimization strategy: first solving placement constraints through massively parallel
sampling, then lifting solutions to full trajectory optimization in joint space. Unlike hierarchical
approaches, SPaSM jointly optimizes object placements and robot trajectories to handle scenarios
where motion feasibility constrains placement options. Experimental evaluation on challenging
benchmarks demonstrates solution times in the realm of $\textbf{milliseconds}$ with a 100% success
rate; a $4000\times$ speedup compared to existing approaches. Code and examples are available at
$\href{https://commalab.org/papers/spasm}{commalab.org/papers/spasm}$.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0361 - Differentiable Particle Optimization for Fast Sequential Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lucas Chen, Shrutheesh Raman Iyer, Zachary Kingston

