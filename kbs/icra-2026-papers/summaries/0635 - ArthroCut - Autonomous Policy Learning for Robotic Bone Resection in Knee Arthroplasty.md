---
doc_type: short
full_text: sources/0635 - ArthroCut - Autonomous Policy Learning for Robotic Bone Resection in Knee Arthroplasty.md
---

# 0635. ArthroCut: Autonomous Policy Learning for Robotic Bone Resection in Knee Arthroplasty

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ArthroCut: Autonomous Policy Learning for Robotic Bone Resection in Knee Arthroplasty
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.03957v1
- PDF: https://arxiv.org/pdf/2603.03957v1

## Abstract-backed summary

Despite rapid commercialization of surgical robots, their autonomy and real-time decision-making
remain limited in practice. To address this gap, we propose ArthroCut, an autonomous policy learning
framework that upgrades knee arthroplasty robots from assistive execution to context-aware action
generation. ArthroCut fine-tunes a Qwen--VL backbone on a self-built, time-synchronized multimodal
dataset from 21 complete cases (23,205 RGB--D pairs), integrating preoperative CT/MR, intraoperative
NDI tracking of bones and end effector, RGB--D surgical video, robot state, and textual intent. The
method operates on two complementary token families -- Preoperative Imaging Tokens (PIT) to encode
patient-specific anatomy and planned resection planes, and Time-Aligned Surgical Tokens (TAST) to
fuse real-time visual, geometric, and kinematic evidence -- and emits an interpretable action
grammar under grammar/safety-constrained decoding. In bench-top experiments on a knee prosthesis
across seven trials, ArthroCut achieves an average success rate of 86% over the six standard
resections, significantly outperforming strong baselines trained under the same protocol. Ablations
show that TAST is the principal driver of reliability while PIT provides essential anatomical
grounding, and their combination yields the most stable multi-plane execution. These results
indicate that aligning preoperative geometry with time-aligned intraoperative perception and
translating that alignment into tokenized, constrained actions is an effective path toward robust,
interpretable autonomy in orthopedic robotic surgery.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0635 - ArthroCut - Autonomous Policy Learning for Robotic Bone Resection in Knee Arthroplasty]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xu Lu, Yiling Zhang, Wenquan Cheng, Longfei Ma, Fang Chen, Hongen Liao

