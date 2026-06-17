---
doc_type: short
full_text: sources/0178 - K-ARC - Adaptive Robot Coordination for Multi-Robot Kinodynamic Planning.md
---

# 0178. K-ARC: Adaptive Robot Coordination for Multi-Robot Kinodynamic Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** K-ARC: Adaptive Robot Coordination for Multi-Robot Kinodynamic Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.01559v1
- PDF: https://arxiv.org/pdf/2501.01559v1

## Abstract-backed summary

This work presents Kinodynamic Adaptive Robot Coordination (K-ARC), a novel algorithm for
multi-robot kinodynamic planning. Our experimental results show the capability of K-ARC to plan for
up to 32 planar mobile robots, while achieving up to an order of magnitude of speed-up compared to
previous methods in various scenarios. K-ARC is able to achieve this due to its two main properties.
First, K-ARC constructs its solution iteratively by planning in segments, where initial kinodynamic
paths are found through optimization-based approaches and the inter-robot conflicts are resolved
through sampling-based approaches. The interleaving use of sampling-based and optimization-based
approaches allows K-ARC to leverage the strengths of both approaches in different sections of the
planning process where one is more suited than the other, while previous methods tend to emphasize
on one over the other. Second, K-ARC builds on a previously proposed multi-robot motion planning
framework, Adaptive Robot Coordination (ARC), and inherits its strength of focusing on coordination
between robots only when needed, saving computation efforts. We show how the combination of these
two properties allows K-ARC to achieve overall better performance in our simulated experiments with
increasing numbers of robots, increasing degrees of problem difficulties, and increasing
complexities of robot dynamics.

## Key concepts

- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0178 - K-ARC - Adaptive Robot Coordination for Multi-Robot Kinodynamic Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mike Qin, Irving Solis, James Motes, Marco Morales, Nancy M. Amato

