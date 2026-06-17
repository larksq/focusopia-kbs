---
doc_type: short
full_text: sources/0934 - TrajBooster - Boosting Humanoid Whole-Body Manipulation Via Trajectory-Centric Learning.md
---

# 0934. TrajBooster: Boosting Humanoid Whole-Body Manipulation Via Trajectory-Centric Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TrajBooster: Boosting Humanoid Whole-Body Manipulation Via Trajectory-Centric Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.11839v3
- PDF: https://arxiv.org/pdf/2509.11839v3

## Abstract-backed summary

Recent Vision-Language-Action models show potential to generalize across embodiments but struggle to
quickly align with a new robot's action space when high-quality demonstrations are scarce,
especially for bipedal humanoids. We present TrajBooster, a cross-embodiment framework that
leverages abundant wheeled-humanoid data to boost bipedal VLA. Our key idea is to use end-effector
trajectories as a morphology-agnostic interface. TrajBooster (i) extracts 6D dual-arm end-effector
trajectories from real-world wheeled humanoids, (ii) retargets them in simulation to Unitree G1 with
a whole-body controller trained via a heuristic-enhanced harmonized online DAgger to lift
low-dimensional trajectory references into feasible high-dimensional whole-body actions, and (iii)
forms heterogeneous triplets that couple source vision/language with target humanoid-compatible
actions to post-pre-train a VLA, followed by only 10 minutes of teleoperation data collection on the
target humanoid domain. Deployed on Unitree G1, our policy achieves beyond-tabletop household tasks,
enabling squatting, cross-height manipulation, and coordinated whole-body motion with markedly
improved robustness and generalization. Results show that TrajBooster allows existing
wheeled-humanoid data to efficiently strengthen bipedal humanoid VLA performance, reducing reliance
on costly same-embodiment data while enhancing action space understanding and zero-shot skill
transfer capabilities. For more details, For more details, please refer to our
\href{https://jiachengliu3.github.io/TrajBooster/}.

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0934 - TrajBooster - Boosting Humanoid Whole-Body Manipulation Via Trajectory-Centric Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiacheng Liu, Pengxiang Ding, Qihang Zhou, Yuxuan Wu, Da Huang, Zimian Peng, Wei Xiao, Weinan Zhang, Lixin Yang, Cewu Lu, Donglin Wang

