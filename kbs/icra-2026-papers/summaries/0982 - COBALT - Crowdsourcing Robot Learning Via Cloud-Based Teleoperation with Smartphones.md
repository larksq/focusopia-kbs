---
doc_type: short
full_text: sources/0982 - COBALT - Crowdsourcing Robot Learning Via Cloud-Based Teleoperation with Smartphones.md
---

# 0982. COBALT: Crowdsourcing Robot Learning Via Cloud-Based Teleoperation with Smartphones

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** COBALT: Crowdsourcing Robot Learning Via Cloud-Based Teleoperation with Smartphones
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.19138v2
- PDF: https://arxiv.org/pdf/2605.19138v2

## Abstract-backed summary

The scarcity of large-scale, high-quality demonstration data remains a bottleneck in scaling
imitation learning for robotic manipulation. We present COBALT, a teleoperation platform designed to
democratize robot learning at scale both in simulation and in the real world. By leveraging
vectorized environments, our scalable, load-balanced infrastructure supports concurrent
teleoperation by multiple users on a single GPU, yielding a significant reduction in teleoperation
cost. Operators can connect from nearly anywhere on Earth using commonly available devices,
including single or dual smartphones, VR headsets, 3D mice, and keyboards. An inmemory data cache
and efficient video streaming keep control and rendering synchronous, sustaining dozens of
concurrent users at 20 Hz with sub-100 ms end-to-end latency for up to 8 concurrent users per GPU.
We also demonstrate stable operation supporting 256 simulated clients across 8 GPUs, underscoring
the system's ability to scale across hardware and within individual servers. We perform a
comprehensive user study showing that phone-based teleoperation performs comparably to or better
than specialized hardware, enabling faster, more ergonomic data collection. To ensure data quality,
COBALT logs a suite of real-time metrics to automatically filter suboptimal demonstrations. We
further demonstrate that a structured user training curriculum significantly improves data
collection quality. Guided by insights from our user study, we crowdsource the collection of a
large-scale, high-quality pilot dataset with 7500+ demonstrations (50+ hours) collected with
smartphones across nine countries over five days. We validate the dataset's quality by training
state-of-the-art imitation learning algorithms. Please visit https://cobalt-teleop.github.io/ for
more details.

## Key concepts

- [[concepts/high-quality|High Quality]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0982 - COBALT - Crowdsourcing Robot Learning Via Cloud-Based Teleoperation with Smartphones]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ayush Agarwal, Ansh Gandhi, Jeremy A. Collins, Omar Rayyan, Aryan Sarswat, Ranjani Koushik, Masoud Moghani, Ajay Mandlekar, Animesh Garg

