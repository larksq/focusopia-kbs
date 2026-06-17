---
doc_type: source
venue: ICRA 2026
paper_index: 597
---

# 0597. Following Is All You Need: Robot Crowd Navigation Using People As Planners

## Provenance

- arXiv: http://arxiv.org/abs/2504.10828v2
- PDF: https://arxiv.org/pdf/2504.10828v2
- Authors: Yuwen Liao, Xinhang Xu, Ruofei Bai, Yizhuo Yang, Muqing Cao, Shenghai Yuan, Lihua Xie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0597 - Following Is All You Need - Robot Crowd Navigation Using People As Planners]]

## Concepts

- [[concepts/environments-requires|Environments Requires]]
- [[concepts/high-level|High Level]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/robot-navigation|Robot Navigation]]

## Abstract

Navigating in crowded environments requires the robot to be equipped with high-level reasoning and
planning techniques. Existing works focus on developing complex and heavyweight planners while
ignoring the role of human intelligence. Since humans are highly capable agents who are also widely
available in a crowd navigation setting, we propose an alternative scheme where the robot utilises
people as planners to benefit from their effective planning decisions and social behaviours. Through
a set of rule-based evaluations, we identify suitable human leaders who exhibit the potential to
guide the robot towards its goal. Using a simple base planner, the robot follows the selected leader
through shorthorizon subgoals that are designed to be straightforward to achieve. We demonstrate
through both simulated and real-world experiments that our novel framework generates safe and
efficient robot plans compared to existing planners, even without predictive or data-driven modules.
Our method also brings human-like robot behaviours without explicitly defining traffic rules and
social norms. Code will be available at https://github.com/centiLinda/PeopleAsPlanner.git.

