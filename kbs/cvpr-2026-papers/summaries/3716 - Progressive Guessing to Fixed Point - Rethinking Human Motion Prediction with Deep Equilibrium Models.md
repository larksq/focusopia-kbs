---
doc_type: short
full_text: sources/3716 - Progressive Guessing to Fixed Point - Rethinking Human Motion Prediction with Deep Equilibrium Models.md
---

# 3716. Progressive Guessing to Fixed Point: Rethinking Human Motion Prediction with Deep Equilibrium Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progressive Guessing to Fixed Point: Rethinking Human Motion Prediction with Deep Equilibrium Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Progressive_Guessing_to_Fixed_Point_Rethinking_Human_Motion_Prediction_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_Progressive_Guessing_to_Fixed_Point_Rethinking_Human_Motion_Prediction_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Many recent human motion prediction methods adopt a multi-stage refinement framework, where each
stage produces an initial guess of future poses for the next stage. These guesses are progressively
refined towards the target prediction through a sequence of spatial-temporal reasoning
stages.However, such a cascaded design incurs large computation and memory overheads that grow at
least linearly with network depth, and lack an explicit stopping criteria.In this paper, we propose
MotionDEQ, a deep equilibrium motion predictor that reformulates progressive guessing paradigm as a
fixed point problem within an implicit layer. This formulation is conceptually equivalent to
performing infinitely many refinement steps, but requires only O(1) training memory and can be
solved efficiently through any black-box solvers. We carefully design this implicit refinement
process by integrating Euclidean geometric transformations into equilibrium learning, allowing the
entire network to be equivariant. We also find DEQs naturally fit the real-world scenario where
motion data comes streamingly: the converged fixed point can be reused as a warm initial guess, to
help recycle the redundant inference computation when making subsequent predictions.Our experiments
demonstrate that MotionDEQ achieves the state-of-the-art prediction performances with superior
memory efficiency, using fewer than 300K parameters with 55.3mm prediction error at 400ms on the
Human3.6M dataset.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3716 - Progressive Guessing to Fixed Point - Rethinking Human Motion Prediction with Deep Equilibrium Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Dong, Sun, Huaijiang, Liu, Fan, Zheng, Yuhui

