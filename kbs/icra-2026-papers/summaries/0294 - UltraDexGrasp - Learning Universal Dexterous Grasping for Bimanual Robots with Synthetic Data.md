---
doc_type: short
full_text: sources/0294 - UltraDexGrasp - Learning Universal Dexterous Grasping for Bimanual Robots with Synthetic Data.md
---

# 0294. UltraDexGrasp: Learning Universal Dexterous Grasping for Bimanual Robots with Synthetic Data

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UltraDexGrasp: Learning Universal Dexterous Grasping for Bimanual Robots with Synthetic Data
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05312v1
- PDF: https://arxiv.org/pdf/2603.05312v1

## Abstract-backed summary

Grasping is a fundamental capability for robots to interact with the physical world. Humans,
equipped with two hands, autonomously select appropriate grasp strategies based on the shape, size,
and weight of objects, enabling robust grasping and subsequent manipulation. In contrast, current
robotic grasping remains limited, particularly in multi-strategy settings. Although substantial
efforts have targeted parallel-gripper and single-hand grasping, dexterous grasping for bimanual
robots remains underexplored, with data being a primary bottleneck. Achieving physically plausible
and geometrically conforming grasps that can withstand external wrenches poses significant
challenges. To address these issues, we introduce UltraDexGrasp, a framework for universal dexterous
grasping with bimanual robots. The proposed data-generation pipeline integrates optimization-based
grasp synthesis with planning-based demonstration generation, yielding high-quality and diverse
trajectories across multiple grasp strategies. With this framework, we curate UltraDexGrasp-20M, a
large-scale, multi-strategy grasp dataset comprising 20 million frames across 1,000 objects. Based
on UltraDexGrasp-20M, we further develop a simple yet effective grasp policy that takes point clouds
as input, aggregates scene features via unidirectional attention, and predicts control commands.
Trained exclusively on synthetic data, the policy achieves robust zero-shot sim-to-real transfer and
consistently succeeds on novel objects with varied shapes, sizes, and weights, attaining an average
success rate of 81.2% in real-world universal dexterous grasping. To facilitate future research on
grasping with bimanual robots, we open-source the data generation pipeline at
https://github.com/InternRobotics/UltraDexGrasp.

## Key concepts

- [[concepts/dexterous-grasping|Dexterous Grasping]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0294 - UltraDexGrasp - Learning Universal Dexterous Grasping for Bimanual Robots with Synthetic Data]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sizhe Yang, Yiman Xie, Zhixuan Liang, Yang Tian, Jia Zeng, Dahua Lin, Jiangmiao Pang

