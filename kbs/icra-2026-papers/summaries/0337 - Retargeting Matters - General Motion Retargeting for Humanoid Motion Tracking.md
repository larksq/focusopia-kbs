---
doc_type: short
full_text: sources/0337 - Retargeting Matters - General Motion Retargeting for Humanoid Motion Tracking.md
---

# 0337. Retargeting Matters: General Motion Retargeting for Humanoid Motion Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Retargeting Matters: General Motion Retargeting for Humanoid Motion Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.02252v1
- PDF: https://arxiv.org/pdf/2510.02252v1

## Abstract-backed summary

Humanoid motion tracking policies are central to building teleoperation pipelines and hierarchical
controllers, yet they face a fundamental challenge: the embodiment gap between humans and humanoid
robots. Current approaches address this gap by retargeting human motion data to humanoid embodiments
and then training reinforcement learning (RL) policies to imitate these reference trajectories.
However, artifacts introduced during retargeting, such as foot sliding, self-penetration, and
physically infeasible motion are often left in the reference trajectories for the RL policy to
correct. While prior work has demonstrated motion tracking abilities, they often require extensive
reward engineering and domain randomization to succeed. In this paper, we systematically evaluate
how retargeting quality affects policy performance when excessive reward tuning is suppressed. To
address issues that we identify with existing retargeting methods, we propose a new retargeting
method, General Motion Retargeting (GMR). We evaluate GMR alongside two open-source retargeters, PHC
and ProtoMotions, as well as with a high-quality closed-source dataset from Unitree. Using
BeyondMimic for policy training, we isolate retargeting effects without reward tuning. Our
experiments on a diverse subset of the LAFAN1 dataset reveal that while most motions can be tracked,
artifacts in retargeted data significantly reduce policy robustness, particularly for dynamic or
long sequences. GMR consistently outperforms existing open-source methods in both tracking
performance and faithfulness to the source motion, achieving perceptual fidelity and policy success
rates close to the closed-source baseline. Website: https://jaraujo98.github.io/retargeting_matters.
Code: https://github.com/YanjieZe/GMR.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/embodiment-gap|Embodiment Gap]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/prior-work-has|Prior Work Has]]

## Source note

- [[sources/0337 - Retargeting Matters - General Motion Retargeting for Humanoid Motion Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Joao Pedro Araujo, Yanjie Ze, Pei Xu, Jiajun Wu, C. Karen Liu

