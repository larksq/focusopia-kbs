---
doc_type: source
venue: ICRA 2026
paper_index: 591
---

# 0591. AORRTC: Almost-Surely Asymptotically Optimal Planning with RRT-Connect

## Provenance

- arXiv: http://arxiv.org/abs/2505.10542v4
- PDF: https://arxiv.org/pdf/2505.10542v4
- Authors: Tyler Wilson, Wil Thomason, Zachary Kingston, Jonathan Gammell
- Local PDF: not downloaded

## Linked summary

- [[summaries/0591 - AORRTC - Almost-Surely Asymptotically Optimal Planning with RRT-Connect]]

## Concepts

- [[concepts/almost-surely|Almost Surely]]
- [[concepts/almost-surely-asymptotically|Almost Surely Asymptotically]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]

## Abstract

Finding high-quality solutions quickly is an important objective in motion planning. This is
especially true for high-degree-of-freedom robots. Satisficing planners have traditionally found
feasible solutions quickly but provide no guarantees on their optimality, while almost-surely
asymptotically optimal (a.s.a.o.) planners have probabilistic guarantees on their convergence
towards an optimal solution but are more computationally expensive. This paper uses the AO-x
meta-algorithm to extend the satisficing RRT-Connect planner to optimal planning. The resulting
Asymptotically Optimal RRT-Connect (AORRTC) finds initial solutions in similar times as RRT-Connect
and uses any additional planning time to converge towards the optimal solution in an anytime manner.
It is proven to be probabilistically complete and a.s.a.o. AORRTC was tested with the Panda (7 DoF)
and Fetch (8 DoF) robotic arms on the MotionBenchMaker dataset. These experiments show that AORRTC
finds initial solutions as fast as RRT-Connect and faster than the tested state-of-the-art a.s.a.o.
algorithms while converging to better solutions faster. AORRTC finds solutions to difficult high-DoF
planning problems in milliseconds where the other a.s.a.o. planners could not consistently find
solutions in seconds. This performance was demonstrated both with and without single
instruction/multiple data (SIMD) acceleration.

