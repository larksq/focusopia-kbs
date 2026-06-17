---
doc_type: short
full_text: sources/0231 - Learning Geometry-Aware Nonprehensile Pushing and Pulling with Dexterous Hands.md
---

# 0231. Learning Geometry-Aware Nonprehensile Pushing and Pulling with Dexterous Hands

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Geometry-Aware Nonprehensile Pushing and Pulling with Dexterous Hands
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18455v4
- PDF: https://arxiv.org/pdf/2509.18455v4

## Abstract-backed summary

Nonprehensile manipulation, such as pushing and pulling, enables robots to move, align, or
reposition objects that may be difficult to grasp due to their geometry, size, or relationship to
the robot or the environment. Much of the existing work in nonprehensile manipulation relies on
parallel-jaw grippers or tools such as rods and spatulas. In contrast, multi-fingered dexterous
hands offer richer contact modes and versatility for handling diverse objects to provide stable
support over the objects, which compensates for the difficulty of modeling the dynamics of
nonprehensile manipulation. Therefore, we propose Geometry-aware Dexterous Pushing and Pulling(GD2P)
for nonprehensile manipulation with dexterous robotic hands. We study pushing and pulling by framing
the problem as synthesizing and learning pre-contact dexterous hand poses that lead to effective
manipulation. We generate diverse hand poses via contact-guided sampling, filter them using physics
simulation, and train a diffusion model conditioned on object geometry to predict viable poses. At
test time, we sample hand poses and use standard motion planners to select and execute pushing and
pulling actions. We perform extensive real-world experiments with an Allegro Hand and a LEAP Hand,
demonstrating that GD2P offers a scalable route for generating dexterous nonprehensile manipulation
motions with its applicability to different hand morphologies. Our project website is available at:
geodex2p.github.io.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/robotic-hands|Robotic Hands]]

## Source note

- [[sources/0231 - Learning Geometry-Aware Nonprehensile Pushing and Pulling with Dexterous Hands]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yunshuang Li, Yiyang Ling, Gaurav S. Sukhatme, Daniel Seita

