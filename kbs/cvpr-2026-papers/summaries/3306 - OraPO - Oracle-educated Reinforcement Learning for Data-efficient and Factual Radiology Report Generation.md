---
doc_type: short
full_text: sources/3306 - OraPO - Oracle-educated Reinforcement Learning for Data-efficient and Factual Radiology Report Generation.md
---

# 3306. OraPO: Oracle-educated Reinforcement Learning for Data-efficient and Factual Radiology Report Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** OraPO: Oracle-educated Reinforcement Learning for Data-efficient and Factual Radiology Report Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_OraPO_Oracle-educated_Reinforcement_Learning_for_Data-efficient_and_Factual_Radiology_Report_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_OraPO_Oracle-educated_Reinforcement_Learning_for_Data-efficient_and_Factual_Radiology_Report_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiology report generation (RRG) aims to automatically produce clinically faithful reports from
chest X-ray images. Prevailing work typically follows a scale-driven paradigm, by multi-stage
training over large paired corpora and oversized backbones, making pipelines highly data- and
compute-intensive. In this paper, we propose Oracle-educated GRPO (OraPO) with a FactScore-based
reward (FactS) to tackle the RRG task under constrained budgets. OraPO enables single-stage, RL-only
training by converting failed GRPO explorations on rare or difficult studies into direct preference
supervision via a lightweight oracle step. FactS grounds learning in diagnostic evidence by
extracting atomic clinical facts and checking entailment against ground-truth labels, yielding
dense, interpretable sentence-level rewards. Together, OraPO and FactS create a compact and powerful
framework that significantly improves learning efficiency on clinically challenging cases, setting
the new SOTA performance on the CheXpert Plus dataset (0.341 in F1) with 2-3 orders of magnitude
less training data using a small base VLM on modest hardware.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/radiology-report-generation|Radiology Report Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3306 - OraPO - Oracle-educated Reinforcement Learning for Data-efficient and Factual Radiology Report Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zhuoxiao, Yu, Hongyang, Xu, Ying, Luo, Yadan, Duong, Long, Li, Yuan-Fang

