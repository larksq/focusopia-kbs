---
doc_type: short
full_text: sources/1164 - RoTri-Diff - A Spatial Robot�Object Triadic Interaction-Guided Diffusion Model for Bimanual Manipulation.md
---

# 1164. RoTri-Diff: A Spatial Robot�Object Triadic Interaction-Guided Diffusion Model for Bimanual Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RoTri-Diff: A Spatial Robot�Object Triadic Interaction-Guided Diffusion Model for Bimanual Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07165v1
- PDF: https://arxiv.org/pdf/2603.07165v1

## Abstract-backed summary

Bimanual manipulation is a fundamental robotic skill that requires continuous and precise
coordination between two arms. While imitation learning (IL) is the dominant paradigm for acquiring
this capability, existing approaches, whether robot-centric or object-centric, often overlook the
dynamic geometric relationship among the two arms and the manipulated object. This limitation
frequently leads to inter-arm collisions, unstable grasps, and degraded performance in complex
tasks. To address this, in this paper we explicitly models the Robot-Object Triadic Interaction
(RoTri) representation in bimanual systems, by encoding the relative 6D poses between the two arms
and the object to capture their spatial triadic relationship and establish continuous triangular
geometric constraints. Building on this, we further introduce RoTri-Diff, a diffusion-based
imitation learning framework that combines RoTri constraints with robot keyposes and object motion
in a hierarchical diffusion process. This enables the generation of stable, coordinated trajectories
and robust execution across different modes of bimanual manipulation. Extensive experiments show
that our approach outperforms state-of-the-art baselines by 10.2% on 11 representative RLBench2
tasks and achieves stable performance on 4 challenging real-world bimanual tasks. Project website:
https://rotri-diff.github.io/.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/1164 - RoTri-Diff - A Spatial Robot�Object Triadic Interaction-Guided Diffusion Model for Bimanual Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zixuan Chen, Nga Teng Chan, Yiwen Hou, Chenrui Tie, Zixuan Liu, Haonan Chen, Junting Chen, Jieqi Shi, Yang Gao, Jing Huo, Lin Shao

