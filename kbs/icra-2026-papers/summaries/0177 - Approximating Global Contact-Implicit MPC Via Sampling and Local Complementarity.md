---
doc_type: short
full_text: sources/0177 - Approximating Global Contact-Implicit MPC Via Sampling and Local Complementarity.md
---

# 0177. Approximating Global Contact-Implicit MPC Via Sampling and Local Complementarity

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Approximating Global Contact-Implicit MPC Via Sampling and Local Complementarity
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.13350v2
- PDF: https://arxiv.org/pdf/2505.13350v2

## Abstract-backed summary

To achieve general-purpose dexterous manipulation, robots must rapidly devise and execute
contact-rich behaviors. Existing model-based controllers are incapable of globally optimizing in
real-time over the exponential number of possible contact sequences. Instead, recent progress in
contact-implicit control has leveraged simpler models that, while still hybrid, make local
approximations. However, the use of local models inherently limits the controller to only exploit
nearby interactions, potentially requiring intervention to richly explore the space of possible
contacts. We present a novel approach which leverages the strengths of local complementarity-based
control in combination with low-dimensional, but global, sampling of possible end-effector
locations. Our key insight is to consider a contact-free stage preceding a contact-rich stage at
every control loop. Our algorithm, in parallel, samples end effector locations to which the
contact-free stage can move the robot, then considers the cost predicted by contact-rich MPC local
to each sampled location. The result is a globally-informed, contact-implicit controller capable of
real-time dexterous manipulation. We demonstrate our controller on precise, non-prehensile
manipulation of non-convex objects using a Franka Panda arm. Project page:
https://approximating-global-ci-mpc.github.io

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0177 - Approximating Global Contact-Implicit MPC Via Sampling and Local Complementarity]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sharanya Venkatesh, Bibit Bianchini, Alp Aydinoglu, William Yang, Michael Posa

