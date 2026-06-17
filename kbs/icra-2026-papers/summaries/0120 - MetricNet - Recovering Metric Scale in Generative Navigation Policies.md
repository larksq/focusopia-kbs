---
doc_type: short
full_text: sources/0120 - MetricNet - Recovering Metric Scale in Generative Navigation Policies.md
---

# 0120. MetricNet: Recovering Metric Scale in Generative Navigation Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MetricNet: Recovering Metric Scale in Generative Navigation Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13965v2
- PDF: https://arxiv.org/pdf/2509.13965v2

## Abstract-backed summary

Generative navigation policies have made rapid progress in improving end-to-end learned navigation.
Despite their promising results, this paradigm has two structural problems. First, the sampled
trajectories exist in an abstract, unscaled space without metric grounding. Second, the control
strategy discards the full path, instead moving directly towards a single waypoint. This leads to
short-sighted and unsafe actions, moving the robot towards obstacles that a complete and correctly
scaled path would circumvent. To address these issues, we propose MetricNet, an effective add-on for
generative navigation that predicts the metric distance between waypoints, grounding policy outputs
in metric coordinates. We evaluate our method in simulation with a new benchmarking framework and
show that executing MetricNet-scaled waypoints significantly improves both navigation and
exploration performance. Beyond simulation, we further validate our approach in real-world
experiments. Finally, we propose MetricNav, which integrates MetricNet into a navigation policy to
guide the robot away from obstacles while still moving towards the goal.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0120 - MetricNet - Recovering Metric Scale in Generative Navigation Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Abhijeet Nayak, Débora Oliveira Makowski, Samiran Gode, Cordelia Schmid, Wolfram Burgard

