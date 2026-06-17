---
doc_type: short
full_text: sources/0075 - DiSPo - Diffusion-SSM Based Policy Learning for Coarse-To-Fine Action Discretization.md
---

# 0075. DiSPo: Diffusion-SSM Based Policy Learning for Coarse-To-Fine Action Discretization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DiSPo: Diffusion-SSM Based Policy Learning for Coarse-To-Fine Action Discretization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2409.14719v4
- PDF: https://arxiv.org/pdf/2409.14719v4

## Abstract-backed summary

We aim to solve the problem of generating coarse-to-fine skills learning from demonstrations (LfD).
To scale precision, traditional LfD approaches often rely on extensive fine-grained demonstrations
with external interpolations or dynamics models with limited generalization capabilities. For
memory-efficient learning and convenient granularity change, we propose a novel diffusion-state
space model (SSM) based policy (DiSPo) that learns from diverse coarse skills and produces varying
control scales of actions by leveraging an SSM, Mamba. Our evaluations show the adoption of Mamba
and the proposed step-scaling method enable DiSPo to outperform in three coarse-to-fine benchmark
tests with maximum 81% higher success rate than baselines. In addition, DiSPo improves inference
efficiency by generating coarse motions in less critical regions. We finally demonstrate the
scalability of actions with simulation and real-world manipulation tasks. Code and Videos are
available at https://robo-dispo.github.io.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/approaches-often|Approaches Often]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0075 - DiSPo - Diffusion-SSM Based Policy Learning for Coarse-To-Fine Action Discretization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nayoung Oh, Jaehyeong Jang, Moonkyeong Jung, Daehyung Park

