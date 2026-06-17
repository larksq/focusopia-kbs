---
doc_type: short
full_text: sources/1212 - Learning Task-Invariant Properties Via Dreamer - Enabling Efficient Policy Transfer for Quadruped Robots.md
---

# 1212. Learning Task-Invariant Properties Via Dreamer: Enabling Efficient Policy Transfer for Quadruped Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Task-Invariant Properties Via Dreamer: Enabling Efficient Policy Transfer for Quadruped Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.02911v1
- PDF: https://arxiv.org/pdf/2604.02911v1

## Abstract-backed summary

Achieving quadruped robot locomotion across diverse and dynamic terrains presents significant
challenges, primarily due to the discrepancies between simulation environments and real-world
conditions. Traditional sim-to-real transfer methods often rely on manual feature design or costly
real-world fine-tuning. To address these limitations, this paper proposes the DreamTIP framework,
which incorporates Task-Invariant Properties learning within the Dreamer world model architecture to
enhance sim-to-real transfer capabilities. Guided by large language models, DreamTIP identifies and
leverages Task-Invariant Properties, such as contact stability and terrain clearance, which exhibit
robustness to dynamic variations and strong transferability across tasks. These properties are
integrated into the world model as auxiliary prediction targets, enabling the policy to learn
representations that are insensitive to underlying dynamic changes. Furthermore, an efficient
adaptation strategy is designed, employing a mixed replay buffer and regularization constraints to
rapidly calibrate to real-world dynamics while effectively mitigating representation collapse and
catastrophic forgetting. Extensive experiments on complex terrains, including Stair, Climb, Tilt,
and Crawl, demonstrate that DreamTIP significantly outperforms state-of-the-art baselines in both
simulated and real-world environments. Our method achieves an average performance improvement of
28.1% across eight distinct simulated transfer tasks. In the real-world Climb task, the baseline
method achieved only a 10\ success rate, whereas our method attained a 100% success rate. These
results indicate that incorporating Task-Invariant Properties into Dreamer learning offers a novel
solution for achieving robust and transferable robot locomotion.

## Key concepts

- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/policy-that|Policy That]]
- [[concepts/presents-significant-challenges|Presents Significant Challenges]]
- [[concepts/quadruped-robots|Quadruped Robots]]

## Source note

- [[sources/1212 - Learning Task-Invariant Properties Via Dreamer - Enabling Efficient Policy Transfer for Quadruped Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Junyang Liang, Yuxuan Liu, Yabin Chang, Junfan Lin, Junkai Ji, Hui Li, Changxin Huang, Jianqiang Li

