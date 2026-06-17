---
doc_type: short
full_text: sources/0797 - SeFA-Policy - Fast and Accurate Visuomotor Policy Learning with Selective Flow Alignment.md
---

# 0797. SeFA-Policy: Fast and Accurate Visuomotor Policy Learning with Selective Flow Alignment

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SeFA-Policy: Fast and Accurate Visuomotor Policy Learning with Selective Flow Alignment
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.08583v1
- PDF: https://arxiv.org/pdf/2511.08583v1

## Abstract-backed summary

Developing efficient and accurate visuomotor policies poses a central challenge in robotic imitation
learning. While recent rectified flow approaches have advanced visuomotor policy learning, they
suffer from a key limitation: After iterative distillation, generated actions may deviate from the
ground-truth actions corresponding to the current visual observation, leading to accumulated error
as the reflow process repeats and unstable task execution. We present Selective Flow Alignment
(SeFA), an efficient and accurate visuomotor policy learning framework. SeFA resolves this challenge
by a selective flow alignment strategy, which leverages expert demonstrations to selectively correct
generated actions and restore consistency with observations, while preserving multimodality. This
design introduces a consistency correction mechanism that ensures generated actions remain
observation-aligned without sacrificing the efficiency of one-step flow inference. Extensive
experiments across both simulated and real-world manipulation tasks show that SeFA Policy surpasses
state-of-the-art diffusion-based and flow-based policies, achieving superior accuracy and robustness
while reducing inference latency by over 98%. By unifying rectified flow efficiency with
observation-consistent action generation, SeFA provides a scalable and dependable solution for
real-time visuomotor policy learning. Code is available on https://github.com/RongXueZoe/SeFA.

## Key concepts

- [[concepts/central-challenge|Central Challenge]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0797 - SeFA-Policy - Fast and Accurate Visuomotor Policy Learning with Selective Flow Alignment]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Rong Xue, Jiageng Mao, Mingtong Zhang, Yue Wang

