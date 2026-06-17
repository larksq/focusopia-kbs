---
doc_type: short
full_text: sources/0987 - Formal Safety Verification and Refinement for Generative Motion Planners Via Certified Local Stabilization.md
---

# 0987. Formal Safety Verification and Refinement for Generative Motion Planners Via Certified Local Stabilization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Formal Safety Verification and Refinement for Generative Motion Planners Via Certified Local Stabilization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19688v1
- PDF: https://arxiv.org/pdf/2509.19688v1

## Abstract-backed summary

We present a method for formal safety verification of learning-based generative motion planners.
Generative motion planners (GMPs) offer advantages over traditional planners, but verifying the
safety and dynamic feasibility of their outputs is difficult since neural network verification (NNV)
tools scale only to a few hundred neurons, while GMPs often contain millions. To preserve GMP
expressiveness while enabling verification, our key insight is to imitate the GMP by stabilizing
references sampled from the GMP with a small neural tracking controller and then applying NNV to the
closed-loop dynamics. This yields reachable sets that rigorously certify closed-loop safety, while
the controller enforces dynamic feasibility. Building on this, we construct a library of verified
GMP references and deploy them online in a way that imitates the original GMP distribution whenever
it is safe to do so, improving safety without retraining. We evaluate across diverse planners,
including diffusion, flow matching, and vision-language models, improving safety in simulation (on
ground robots and quadcopters) and on hardware (differential-drive robot).

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/neural-network|Neural Network]]

## Source note

- [[sources/0987 - Formal Safety Verification and Refinement for Generative Motion Planners Via Certified Local Stabilization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Devesh Nath, Haoran Yin, Glen Chou

