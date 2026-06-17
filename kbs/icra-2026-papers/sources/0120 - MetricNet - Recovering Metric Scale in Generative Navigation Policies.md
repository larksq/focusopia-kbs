---
doc_type: source
venue: ICRA 2026
paper_index: 120
---

# 0120. MetricNet: Recovering Metric Scale in Generative Navigation Policies

## Provenance

- arXiv: http://arxiv.org/abs/2509.13965v2
- PDF: https://arxiv.org/pdf/2509.13965v2
- Authors: Abhijeet Nayak, Débora Oliveira Makowski, Samiran Gode, Cordelia Schmid, Wolfram Burgard
- Local PDF: not downloaded

## Linked summary

- [[summaries/0120 - MetricNet - Recovering Metric Scale in Generative Navigation Policies]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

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

