---
doc_type: short
full_text: sources/0678 - PACT - Phase-Like Transition Constraints in Adapter-Based Continual Learning of Vision-Language Models.md
---

# 0678. PACT: Phase-Like Transition Constraints in Adapter-Based Continual Learning of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** PACT: Phase-Like Transition Constraints in Adapter-Based Continual Learning of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PACT_Phase-Like_Transition_Constraints_in_Adapter-Based_Continual_Learning_of_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PACT_Phase-Like_Transition_Constraints_in_Adapter-Based_Continual_Learning_of_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual Learning (CL) enables Vision-Language Models (VLMs) to acquire new capabilities while
retaining prior knowledge, for example, by employing task-specific adapters. Existing CL approaches
typically optimize these adapters to convergence, often with (near-)orthogonality constraints to
reduce interference; however, isolating adapters in orthogonal subspaces can suppress cross-task
transfer and sharing. To address this problem, we provide a new perspective based on PAC-Bayesian
analysis: once the per-task optimization has converged, adapters should be further shaped to satisfy
\underline P hase-like tr\underline A nsition \underline C ons\underline T raints (PACT) -- a
two-part formulation that (i) specifies a phase-like transition relation among adapters and (ii)
imposes explicit constraints that enforce this relation. Under PACT, adapter dynamics resemble the
phase transition of water: the system gravitates toward either a "frozen" (history-preserving,
tightly constrained) or a "melted" (task-adaptive, free) regime, while moving between them smoothly
rather than via hard thresholds. We operationalize PACT by coupling stability and plasticity
regularizers within a two-branch Vision Transformer (ViT), seeding adapters with a Stable Adapter
Initialization (SAI), and introducing a Prior Anchoring (PA) mechanism, thereby inducing phase-like
adapter dynamics. Across diverse CL settings, PACT surpasses state-of-the-art methods while reducing
the number of trainable parameters by 36.96% relative to standard adapter-based baselines. Our code
will be released publicly.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0678 - PACT - Phase-Like Transition Constraints in Adapter-Based Continual Learning of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xuan, Ding, Guiguang, Han, Jungong

