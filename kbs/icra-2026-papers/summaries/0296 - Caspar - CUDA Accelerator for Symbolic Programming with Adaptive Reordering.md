---
doc_type: short
full_text: sources/0296 - Caspar - CUDA Accelerator for Symbolic Programming with Adaptive Reordering.md
---

# 0296. Caspar: CUDA Accelerator for Symbolic Programming with Adaptive Reordering

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Caspar: CUDA Accelerator for Symbolic Programming with Adaptive Reordering
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.30583v1
- PDF: https://arxiv.org/pdf/2605.30583v1

## Abstract-backed summary

We present Caspar, a library that makes the power of modern GPUs more accessible in robotics and
provides a state-of-the-art nonlinear GPU solver that can be applied to a wide range of different
optimization problems. Caspar bridges the gap between expressive symbolic programming in Python and
high-performance GPU runtimes in C++ by automatically generating optimized CUDA kernels from
symbolic expressions. Building on the SymForce library, users can easily define and combine symbolic
expressions, including Lie group operations, to generate custom CUDA kernels. To use Caspar as a
solver, users need only define the symbolic residual functions; Caspar then uses symbolic
differentiation to generate the necessary GPU kernels and interfaces to perform nonlinear
optimization. In this paper, we present the core components of Caspar and showcase its performance
by performing bundle adjustment on the Bundle Adjustment in the Large (BAL) dataset. We benchmark
Caspar against other state-of-the-art bundle adjusters and show that it is 5 to 20 times faster than
the best alternative, requires less memory, and achieves similar accuracy. This illustrates the
benefit of our symbolic GPU programming approach. Caspar is released as part of SymForce and is
freely available at https://github.com/symforce-org/symforce

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/high-performance|High Performance]]
- [[concepts/wide-range|Wide Range]]

## Source note

- [[sources/0296 - Caspar - CUDA Accelerator for Symbolic Programming with Adaptive Reordering]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Emil Martens, Aaron Miller, Matias Varnum, Annette Stahl

