---
doc_type: short
full_text: sources/1224 - Switch - Learning Agile Skills Switching for Humanoid Robots.md
---

# 1224. Switch: Learning Agile Skills Switching for Humanoid Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Switch: Learning Agile Skills Switching for Humanoid Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.14834v1
- PDF: https://arxiv.org/pdf/2604.14834v1

## Abstract-backed summary

Recent advancements in whole-body control through deep reinforcement learning have enabled humanoid
robots to achieve remarkable progress in real-world chal lenging locomotion skills. However,
existing approaches often struggle with flexible transitions between distinct skills, cre ating
safety concerns and practical limitations. To address this challenge, we introduce a hierarchical
multi-skill system, Switch, enabling seamless skill transitions at any moment. Our approach
comprises three key components: (1) a Skill Graph (SG) that establishes potential cross-skill
transitions based on kinematic similarity within multi-skill motion data, (2) a whole-body tracking
policy trained on this skill graph through deep reinforcement learning, and (3) an online skill
scheduler to drive the tracking policy for robust skill execution and smooth transitions. For skill
switching or significant tracking deviations, the scheduler performs online graph search to find the
optimal feasible path, which ensures efficient, stable, and real-time execution of diverse
locomotion skills. Comprehensive experiments demonstrate that Switch empowers humanoid to execute
agile skill transitions with high success rates while maintaining strong motion imitation
performance.

## Key concepts

- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Source note

- [[sources/1224 - Switch - Learning Agile Skills Switching for Humanoid Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuen-Fui Lau, Qihan Zhao, Yinhuai Wang, Runyi Yu, Hok Wai Tsui, Qifeng Chen, Ping Tan

