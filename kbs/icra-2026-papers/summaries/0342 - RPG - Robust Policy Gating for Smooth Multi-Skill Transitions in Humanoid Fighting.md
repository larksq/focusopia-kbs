---
doc_type: short
full_text: sources/0342 - RPG - Robust Policy Gating for Smooth Multi-Skill Transitions in Humanoid Fighting.md
---

# 0342. RPG: Robust Policy Gating for Smooth Multi-Skill Transitions in Humanoid Fighting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RPG: Robust Policy Gating for Smooth Multi-Skill Transitions in Humanoid Fighting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.21355v1
- PDF: https://arxiv.org/pdf/2604.21355v1

## Abstract-backed summary

Humanoid robots have demonstrated impressive motor skills in a wide range of tasks, yet whole-body
control for humanlike long-time, dynamic fighting remains particularly challenging due to the
stringent requirements on agility and stability. While imitation learning enables robots to execute
human-like fighting skills, existing approaches often rely on switching among multiple single-skill
policies or employing a general policy to imitate input reference motions. These strategies suffer
from instability when transitioning between skills, as the mismatch of initial and terminal states
across skills or reference motions introduces out-of-domain disturbances, resulting in unsmooth or
unstable behaviors. In this work, we propose RPG, a hybrid expert policy framework, for smooth and
stable humanoid multi-skills transition. Our approach incorporates motion transition randomization
and temporal randomization to train a unified policy that generates agile fighting actions with
stability and smoothness during skill transitions. Furthermore, we design a control pipeline that
integrates walking/running locomotion with fighting skills, allowing humanlike long-time combat of
arbitrary duration that can be seamlessly interrupted or transit action policies at any time.
Extensive experiments in simulation demonstrate the effectiveness of the proposed framework, and
real-world deployment on the Unitree G1 humanoid robot further validates its robustness and
applicability.

## Key concepts

- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0342 - RPG - Robust Policy Gating for Smooth Multi-Skill Transitions in Humanoid Fighting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yucheng Xin, Jiacheng Bao, Yubo Dong, Xueqian Wang, Bin Zhao, Xuelong Li, Junbo Tan, Dong Wang

