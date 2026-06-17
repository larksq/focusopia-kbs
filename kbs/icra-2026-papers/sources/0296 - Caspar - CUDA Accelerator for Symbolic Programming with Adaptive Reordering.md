---
doc_type: source
venue: ICRA 2026
paper_index: 296
---

# 0296. Caspar: CUDA Accelerator for Symbolic Programming with Adaptive Reordering

## Provenance

- arXiv: http://arxiv.org/abs/2605.30583v1
- PDF: https://arxiv.org/pdf/2605.30583v1
- Authors: Emil Martens, Aaron Miller, Matias Varnum, Annette Stahl
- Local PDF: not downloaded

## Linked summary

- [[summaries/0296 - Caspar - CUDA Accelerator for Symbolic Programming with Adaptive Reordering]]

## Concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/high-performance|High Performance]]
- [[concepts/wide-range|Wide Range]]

## Abstract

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

