---
doc_type: short
full_text: sources/1002 - CDF-Glove - A Cable-Driven Force Feedback Glove for Dexterous Teleoperation.md
---

# 1002. CDF-Glove: A Cable-Driven Force Feedback Glove for Dexterous Teleoperation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CDF-Glove: A Cable-Driven Force Feedback Glove for Dexterous Teleoperation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05804v1
- PDF: https://arxiv.org/pdf/2603.05804v1

## Abstract-backed summary

High-quality teleoperated demonstrations are a primary bottleneck for imitation learning (IL) in
dexterous manipulation. However, haptic feedback provides operators with real-time contact
information, enabling real-time finger posture adjustments, and thereby improving demonstration
quality. Existing dexterous teleoperation platforms typically omit haptic feedback and remain bulky
and expensive. We introduce CDF-Glove, a lightweight and low cost cable-driven force-feedback glove.
The real-time state is available for 20 finger degrees of freedom (DoF), of which 16 are directly
sensed and 4 are passively coupled (inferred from kinematic constraints). We develop a kinematic
model and control stack for the glove, and validate them across multiple robotic hands with diverse
kinematics and DoF. The CDF-Glove achieves distal joint repeatability of 0.4 degrees, and delivers
about 200 ms force feedback latency, yielding a 4x improvement in task success rate relative to
no-feedback teleoperation. We collect two bimanual teleoperation datasets, on which we train and
evaluate Diffusion Policy baselines. Compared to kinesthetic teaching, the policies trained in our
teleoperated demonstrations increase the average success rate by 55% and reduce the mean completion
time by approximately 15.2 seconds (a 47.2% relative reduction). In particular, the CDF-Glove costs
approximately US$230. The code and designs are released as open source at
https://cdfglove.github.io/.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/high-quality|High Quality]]
- [[concepts/low-cost|Low Cost]]

## Source note

- [[sources/1002 - CDF-Glove - A Cable-Driven Force Feedback Glove for Dexterous Teleoperation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Huayue Liang, Ruochong Li, Yaodong Yang, Long Zeng, Yuanpei Chen, Xueqian Wang

