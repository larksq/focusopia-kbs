---
doc_type: short
full_text: sources/0195 - Hierarchical DLO Routing with Reinforcement Learning and In-Context Vision-Language Models.md
---

# 0195. Hierarchical DLO Routing with Reinforcement Learning and In-Context Vision-Language Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Hierarchical DLO Routing with Reinforcement Learning and In-Context Vision-Language Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.19268v2
- PDF: https://arxiv.org/pdf/2510.19268v2

## Abstract-backed summary

Long-horizon routing tasks of deformable linear objects (DLOs), such as cables and ropes, are common
in industrial assembly lines and everyday life. These tasks are particularly challenging because
they require robots to manipulate DLO with long-horizon planning and reliable skill execution.
Successfully completing such tasks demands adapting to their nonlinear dynamics, decomposing
abstract routing goals, and generating multi-step plans composed of multiple skills, all of which
require accurate high-level reasoning during execution. In this paper, we propose a fully autonomous
hierarchical framework for solving challenging DLO routing tasks. Given an implicit or explicit
routing goal expressed in language, our framework leverages vision-language models~(VLMs) for
in-context high-level reasoning to synthesize feasible plans, which are then executed by low-level
skills trained via reinforcement learning. To improve robustness over long horizons, we further
introduce a failure recovery mechanism that reorients the DLO into insertion-feasible states. Our
approach generalizes to diverse scenes involving object attributes, spatial descriptions, implicit
language commands, and \myred{extended 5-clip settings}. It achieves an overall success rate of 92\%
across long-horizon routing scenarios. Please refer to our project page:
https://icra2026-dloroute.github.io/DLORoute/

## Key concepts

- [[concepts/high-level|High Level]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/low-level|Low Level]]
- [[concepts/particularly-challenging|Particularly Challenging]]

## Source note

- [[sources/0195 - Hierarchical DLO Routing with Reinforcement Learning and In-Context Vision-Language Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mingen Li, Houjian Yu, Yixuan Huang, Youngjin Hong, Hantao Ye, Changhyun Choi

