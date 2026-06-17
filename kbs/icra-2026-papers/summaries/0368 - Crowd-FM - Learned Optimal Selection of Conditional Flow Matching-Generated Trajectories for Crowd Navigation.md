---
doc_type: short
full_text: sources/0368 - Crowd-FM - Learned Optimal Selection of Conditional Flow Matching-Generated Trajectories for Crowd Navigation.md
---

# 0368. Crowd-FM: Learned Optimal Selection of Conditional Flow Matching-Generated Trajectories for Crowd Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Crowd-FM: Learned Optimal Selection of Conditional Flow Matching-Generated Trajectories for Crowd Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.06698v2
- PDF: https://arxiv.org/pdf/2602.06698v2

## Abstract-backed summary

Safe and computationally efficient local planning for mobile robots in dense, unstructured human
crowds remains a fundamental challenge. Moreover, ensuring that robot trajectories are similar to
how a human moves will increase the acceptance of the robot in human environments. In this paper, we
present Crowd-FM, a learning-based approach to address both safety and human-likeness challenges.
Our approach has two novel components. First, we train a Conditional Flow-Matching (CFM) policy over
a dataset of optimally controlled trajectories to learn a set of collision-free primitives that a
robot can choose at any given scenario. The chosen optimal control solver can generate multi-modal
collision-free trajectories, allowing the CFM policy to learn a diverse set of maneuvers. Secondly,
we learn a score function over a dataset of human demonstration trajectories that provides a
human-likeness score for the flow primitives. At inference time, computing the optimal trajectory
requires selecting the one with the highest score. Our approach improves the state-of-the-art by
showing that our CFM policy alone can produce collision-free navigation with a higher success rate
than existing learning-based baselines. Furthermore, when augmented with inference-time refinement,
our approach can outperform even expensive optimisation-based planning approaches. Finally, we
validate that our scoring network can select trajectories closer to the expert data than a manually
designed cost function.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/fundamental-challenge|Fundamental Challenge]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0368 - Crowd-FM - Learned Optimal Selection of Conditional Flow Matching-Generated Trajectories for Crowd Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Antareep Singha, Laksh Nanwani, Mathai Mathew P., Samkit Jain, Phani Teja Singamaneni, Arun Kumar Singh, K. Madhava Krishna

