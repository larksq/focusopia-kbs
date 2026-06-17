---
doc_type: short
full_text: sources/0481 - Robust Online Residual Refinement Via Koopman-Guided Dynamics Modeling.md
---

# 0481. Robust Online Residual Refinement Via Koopman-Guided Dynamics Modeling

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Robust Online Residual Refinement Via Koopman-Guided Dynamics Modeling
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.12562v1
- PDF: https://arxiv.org/pdf/2509.12562v1

## Abstract-backed summary

Imitation learning (IL) enables efficient skill acquisition from demonstrations but often struggles
with long-horizon tasks and high-precision control due to compounding errors. Residual policy
learning offers a promising, model-agnostic solution by refining a base policy through closed-loop
corrections. However, existing approaches primarily focus on local corrections to the base policy,
lacking a global understanding of state evolution, which limits robustness and generalization to
unseen scenarios. To address this, we propose incorporating global dynamics modeling to guide
residual policy updates. Specifically, we leverage Koopman operator theory to impose linear
time-invariant structure in a learned latent space, enabling reliable state transitions and improved
extrapolation for long-horizon prediction and unseen environments. We introduce KORR (Koopman-guided
Online Residual Refinement), a simple yet effective framework that conditions residual corrections
on Koopman-predicted latent states, enabling globally informed and stable action refinement. We
evaluate KORR on long-horizon, fine-grained robotic furniture assembly tasks under various
perturbations. Results demonstrate consistent gains in performance, robustness, and generalization
over strong baselines. Our findings further highlight the potential of Koopman-based modeling to
bridge modern learning methods with classical control theory.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]

## Source note

- [[sources/0481 - Robust Online Residual Refinement Via Koopman-Guided Dynamics Modeling]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhefei Gong, Shangke Lyu, Pengxiang Ding, Wei Xiao, Donglin Wang

