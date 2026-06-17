---
doc_type: short
full_text: sources/2164 - AGiLe - Learning Robust Long-Horizon Manipulation via Affordance-Grounded Bidirectional Latent Planning.md
---

# 2164. AGiLe: Learning Robust Long-Horizon Manipulation via Affordance-Grounded Bidirectional Latent Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** AGiLe: Learning Robust Long-Horizon Manipulation via Affordance-Grounded Bidirectional Latent Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_AGiLe_Learning_Robust_Long-Horizon_Manipulation_via_Affordance-Grounded_Bidirectional_Latent_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_AGiLe_Learning_Robust_Long-Horizon_Manipulation_via_Affordance-Grounded_Bidirectional_Latent_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

The robust execution of long-horizon manipulation tasks remains a central challenge in embodied
intelligence, necessitating both coherent high-level planning and reliable low-level control.
Existing approaches often encounter two critical limitations: the accumulation of prediction errors
in subgoal planning, leading to compounding deviations over time; and the planning-execution gap,
where high-level abstract plans fail to be effectively grounded in the continuous perception-action
space. To address these challenges, we propose a novel unified framework, Affordance-Grounded
Bidirectional Latent Planning (AGiLe). AGiLe introduces a bidirectional latent planning mechanism
that jointly optimizes a backward planner and a forward critic. The backward planner generates
goal-directed subgoals from the final objective, while the forward critic assesses their
reachability, ensuring temporal robustness through sustained consistency in long-horizon planning.
Furthermore, AGiLe bridges the planning-execution gap by leveraging affordance as structural
guidance, grounding abstract subgoals into dense, pixel-level visual affordances that drive action.
This enhances spatial robustness, enabling the system to effectively adapt to semantic and visual
distractors. Extensive empirical evaluations across both simulation and real-world settings confirm
that AGiLe significantly outperforms strong baselines, achieving an 8.5% improvement over prior
state-of-the-art methods and demonstrating strong effectiveness and robustness in long-horizon
manipulation tasks. Project website: https://agile-long.github.io.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2164 - AGiLe - Learning Robust Long-Horizon Manipulation via Affordance-Grounded Bidirectional Latent Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zixuan, Feng, Xiangrong, Shi, Jieqi, Shao, Lin, Huo, Jing, Gao, Yang

