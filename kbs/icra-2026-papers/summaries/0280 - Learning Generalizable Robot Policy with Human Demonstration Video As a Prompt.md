---
doc_type: short
full_text: sources/0280 - Learning Generalizable Robot Policy with Human Demonstration Video As a Prompt.md
---

# 0280. Learning Generalizable Robot Policy with Human Demonstration Video As a Prompt

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Generalizable Robot Policy with Human Demonstration Video As a Prompt
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.20795v2
- PDF: https://arxiv.org/pdf/2505.20795v2

## Abstract-backed summary

Recent robot learning methods commonly rely on imitation learning from massive robotic dataset
collected with teleoperation. When facing a new task, such methods generally require collecting a
set of new teleoperation data and finetuning the policy. Furthermore, the teleoperation data
collection pipeline is also tedious and expensive. Instead, human is able to efficiently learn new
tasks by just watching others do. In this paper, we introduce a novel two-stage framework that
utilizes human demonstrations to learn a generalizable robot policy. Such policy can directly take
human demonstration video as a prompt and perform new tasks without any new teleoperation data and
model finetuning at all. In the first stage, we train video generation model that captures a joint
representation for both the human and robot demonstration video data using cross-prediction. In the
second stage, we fuse the learned representation with a shared action space between human and robot
using a novel prototypical contrastive loss. Empirical evaluations on real-world dexterous
manipulation tasks show the effectiveness and generalization capabilities of our proposed method.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0280 - Learning Generalizable Robot Policy with Human Demonstration Video As a Prompt]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiang Zhu, Yichen Liu, Hezhong Li, Jianyu Chen

