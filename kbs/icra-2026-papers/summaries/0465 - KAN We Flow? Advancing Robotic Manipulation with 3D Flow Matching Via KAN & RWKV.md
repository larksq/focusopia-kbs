---
doc_type: short
full_text: sources/0465 - KAN We Flow? Advancing Robotic Manipulation with 3D Flow Matching Via KAN & RWKV.md
---

# 0465. KAN We Flow? Advancing Robotic Manipulation with 3D Flow Matching Via KAN & RWKV

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** KAN We Flow? Advancing Robotic Manipulation with 3D Flow Matching Via KAN & RWKV
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.01115v2
- PDF: https://arxiv.org/pdf/2602.01115v2

## Abstract-backed summary

Diffusion-based visuomotor policies excel at modeling action distributions but are
inference-inefficient, since recursively denoising from noise to policy requires many steps and
heavy UNet backbones, which hinders deployment on resource-constrained robots. Flow matching
alleviates the sampling burden by learning a one-step vector field, yet prior implementations still
inherit large UNet-style architectures. In this work, we present KAN-We-Flow, a flow-matching policy
that draws on recent advances in Receptance Weighted Key Value (RWKV) and Kolmogorov-Arnold Networks
(KAN) from vision to build a lightweight and highly expressive backbone for 3D manipulation.
Concretely, we introduce an RWKV-KAN block: an RWKV first performs efficient time/channel mixing to
propagate task context, and a subsequent GroupKAN layer applies learnable spline-based, groupwise
functional mappings to perform feature-wise nonlinear calibration of the action mapping on RWKV
outputs. Moreover, we introduce an Action Consistency Regularization (ACR), a lightweight auxiliary
loss that enforces alignment between predicted action trajectories and expert demonstrations via
Euler extrapolation, providing additional supervision to stabilize training and improve policy
precision. Without resorting to large UNets, our design reduces parameters by 86.8\%, maintains fast
runtime, and achieves state-of-the-art success rates on Adroit, Meta-World, and DexArt benchmarks.
Our project page can be viewed in \href{
https://zhihaochen-2003.github.io/KAN-We-Flow.github.io/}{\textcolor{red}{link}}

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0465 - KAN We Flow? Advancing Robotic Manipulation with 3D Flow Matching Via KAN & RWKV]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhihao Chen, Yiyuan Ge, Ziyang Wang

