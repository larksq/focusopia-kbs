---
doc_type: short
full_text: sources/1160 - STRIVE - Structured Representation Integrating VLM Reasoning for Efficient Object Navigation.md
---

# 1160. STRIVE: Structured Representation Integrating VLM Reasoning for Efficient Object Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** STRIVE: Structured Representation Integrating VLM Reasoning for Efficient Object Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.06729v2
- PDF: https://arxiv.org/pdf/2505.06729v2

## Abstract-backed summary

Vision-Language Models (VLMs) have been increasingly integrated into object navigation tasks for
their rich prior knowledge and strong reasoning abilities. However, applying VLMs to navigation
poses two key challenges: effectively representing complex environment information and determining
\textit{when and how} to query VLMs. Insufficient environment understanding and over-reliance on
VLMs (e.g. querying at every step) can lead to unnecessary backtracking and reduced navigation
efficiency, especially in continuous environments. To address these challenges, we propose a novel
framework that constructs a multi-layer representation of the environment during navigation. This
representation consists of viewpoint, object nodes, and room nodes. Viewpoints and object nodes
facilitate intra-room exploration and accurate target localization, while room nodes support
efficient inter-room planning. Building on this representation, we propose a novel two-stage
navigation policy, integrating high-level planning guided by VLM reasoning with low-level
VLM-assisted exploration to efficiently locate a goal object. We evaluated our approach on three
simulated benchmarks (HM3D, RoboTHOR, and MP3D), and achieved state-of-the-art performance on both
the success rate ($\mathord{\uparrow}\, 7.1\%$) and navigation efficiency ($\mathord{\uparrow}\,
12.5\%$). We further validate our method on a real robot platform, demonstrating strong robustness
across 15 object navigation tasks in 10 different indoor environments. Project page is available at
https://zwandering.github.io/STRIVE.github.io/ .

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/1160 - STRIVE - Structured Representation Integrating VLM Reasoning for Efficient Object Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haokun Zhu, Zongtai Li, Zhixuan Liu, Wenshan Wang, Ji Zhang, Jonathan Francis, Jean Oh

