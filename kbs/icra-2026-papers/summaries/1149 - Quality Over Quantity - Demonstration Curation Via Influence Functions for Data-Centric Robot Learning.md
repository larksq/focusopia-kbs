---
doc_type: short
full_text: sources/1149 - Quality Over Quantity - Demonstration Curation Via Influence Functions for Data-Centric Robot Learning.md
---

# 1149. Quality Over Quantity: Demonstration Curation Via Influence Functions for Data-Centric Robot Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Quality Over Quantity: Demonstration Curation Via Influence Functions for Data-Centric Robot Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.09056v1
- PDF: https://arxiv.org/pdf/2603.09056v1

## Abstract-backed summary

Learning from demonstrations has emerged as a promising paradigm for end-to-end robot control,
particularly when scaled to diverse and large datasets. However, the quality of demonstration data,
often collected through human teleoperation, remains a critical bottleneck for effective data-driven
robot learning. Human errors, operational constraints, and teleoperator variability introduce noise
and suboptimal behaviors, making data curation essential yet largely manual and heuristic-driven. In
this work, we propose Quality over Quantity (QoQ), a grounded and systematic approach to identifying
high-quality data by defining data quality as the contribution of each training sample to reducing
loss on validation demonstrations. To efficiently estimate this contribution, we leverage influence
functions, which quantify the impact of individual training samples on model performance. We further
introduce two key techniques to adapt influence functions for robot demonstrations: (i) using
maximum influence across validation samples to capture the most relevant state-action pairs, and
(ii) aggregating influence scores of state-action pairs within the same trajectory to reduce noise
and improve data coverage. Experiments in both simulated and real-world settings show that QoQ
consistently improves policy performances over prior data selection methods.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/high-quality|High Quality]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/1149 - Quality Over Quantity - Demonstration Curation Via Influence Functions for Data-Centric Robot Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haeone Lee, Taywon Min, Junsu Kim, Sinjae Kang, Fangchen Liu, Lerrel Pinto, Kimin Lee

