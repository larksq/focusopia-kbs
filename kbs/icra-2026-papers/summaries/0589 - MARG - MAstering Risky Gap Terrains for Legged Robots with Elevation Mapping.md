---
doc_type: short
full_text: sources/0589 - MARG - MAstering Risky Gap Terrains for Legged Robots with Elevation Mapping.md
---

# 0589. MARG: MAstering Risky Gap Terrains for Legged Robots with Elevation Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MARG: MAstering Risky Gap Terrains for Legged Robots with Elevation Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.20036v2
- PDF: https://arxiv.org/pdf/2509.20036v2

## Abstract-backed summary

Deep Reinforcement Learning (DRL) controllers for quadrupedal locomotion have demonstrated
impressive performance on challenging terrains, allowing robots to execute complex skills such as
climbing, running, and jumping. However, existing blind locomotion controllers often struggle to
ensure safety and efficient traversal through risky gap terrains, which are typically highly
complex, requiring robots to perceive terrain information and select appropriate footholds during
locomotion accurately. Meanwhile, existing perception-based controllers still present several
practical limitations, including a complex multi-sensor deployment system and expensive computing
resource requirements. This paper proposes a DRL controller named MAstering Risky Gap Terrains
(MARG), which integrates terrain maps and proprioception to dynamically adjust the action and
enhance the robot's stability in these tasks. During the training phase, our controller accelerates
policy optimization by selectively incorporating privileged information (e.g., center of mass,
friction coefficients) that are available in simulation but unmeasurable directly in real-world
deployments due to sensor limitations. We also designed three foot-related rewards to encourage the
robot to explore safe footholds. More importantly, a terrain map generation (TMG) model is proposed
to reduce the drift existing in mapping and provide accurate terrain maps using only one LiDAR,
providing a foundation for zero-shot transfer of the learned policy. The experimental results
indicate that MARG maintains stability in various risky terrain tasks.

## Key concepts

- [[concepts/allowing-robots|Allowing Robots]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0589 - MARG - MAstering Risky Gap Terrains for Legged Robots with Elevation Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yinzhao Dong, Ji Ma, Liu Zhao, Wanyue Li, Peng Lu

