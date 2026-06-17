---
doc_type: short
full_text: sources/0123 - Human Motion Intent Inferencing in Teleoperation through a SINDy Paradigm.md
---

# 0123. Human Motion Intent Inferencing in Teleoperation through a SINDy Paradigm

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Human Motion Intent Inferencing in Teleoperation through a SINDy Paradigm
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.08377v1
- PDF: https://arxiv.org/pdf/2511.08377v1

## Abstract-backed summary

Intent inferencing in teleoperation has been instrumental in aligning operator goals and
coordinating actions with robotic partners. However, current intent inference methods often ignore
subtle motion that can be strong indicators for a sudden change in intent. Specifically, we aim to
tackle 1) if we can detect sudden jumps in operator trajectories, 2) how we appropriately use these
sudden jump motions to infer an operator's goal state, and 3) how to incorporate these discontinuous
and continuous dynamics to infer operator motion. Our framework, called Psychic, models these small
indicative motions through a jump-drift-diffusion stochastic differential equation to cover
discontinuous and continuous dynamics. Kramers-Moyal (KM) coefficients allow us to detect jumps with
a trajectory which we pair with a statistical outlier detection algorithm to nominate goal
transitions. Through identifying jumps, we can perform early detection of existing goals and
discover undefined goals in unstructured scenarios. Our framework then applies a Sparse
Identification of Nonlinear Dynamics (SINDy) model using KM coefficients with the goal transitions
as a control input to infer an operator's motion behavior in unstructured scenarios. We demonstrate
Psychic can produce probabilistic reachability sets and compare our strategy to a negative
log-likelihood model fit. We perform a retrospective study on 600 operator trajectories in a
hands-free teleoperation task to evaluate the efficacy of our opensource package, Psychic, in both
offline and online learning.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/has-been|Has Been]]
- [[concepts/methods-often|Methods Often]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0123 - Human Motion Intent Inferencing in Teleoperation through a SINDy Paradigm]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Michael Bowman, Xiaoli Zhang

