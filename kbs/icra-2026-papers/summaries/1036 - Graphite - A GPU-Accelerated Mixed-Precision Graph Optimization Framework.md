---
doc_type: short
full_text: sources/1036 - Graphite - A GPU-Accelerated Mixed-Precision Graph Optimization Framework.md
---

# 1036. Graphite: A GPU-Accelerated Mixed-Precision Graph Optimization Framework

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Graphite: A GPU-Accelerated Mixed-Precision Graph Optimization Framework
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.26581v2
- PDF: https://arxiv.org/pdf/2509.26581v2

## Abstract-backed summary

We present Graphite, a GPU-accelerated nonlinear least squares graph optimization framework. It
provides a CUDA C++ interface to enable the sharing of code between a real-time application, such as
a SLAM system, and its optimization tasks. The framework supports techniques to reduce memory usage,
including in-place optimization, support for multiple floating point types and mixed-precision
modes, and dynamically computed Jacobians. We evaluate Graphite on well-known bundle adjustment
problems and find that it achieves similar performance to MegBA, a solver specialized for bundle
adjustment, while maintaining generality and using less memory. We also apply Graphite to global
visual-inertial bundle adjustment on maps generated from stereo-inertial SLAM datasets, and observe
speed-ups of up to 59x compared to a CPU baseline. Our results indicate that our framework enables
faster large-scale optimization on both desktop and resource-constrained devices.

## Key concepts

- [[concepts/challenges-such|Challenges Such]]
- [[concepts/tasks-such|Tasks Such]]
- [[concepts/that-enable|That Enable]]

## Source note

- [[sources/1036 - Graphite - A GPU-Accelerated Mixed-Precision Graph Optimization Framework]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shishir Gopinath, Karthik Dantu, Steven Y. Ko

