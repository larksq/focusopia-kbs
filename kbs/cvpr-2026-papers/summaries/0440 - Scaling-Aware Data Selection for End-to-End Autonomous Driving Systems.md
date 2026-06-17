---
doc_type: short
full_text: sources/0440 - Scaling-Aware Data Selection for End-to-End Autonomous Driving Systems.md
---

# 0440. Scaling-Aware Data Selection for End-to-End Autonomous Driving Systems

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling-Aware Data Selection for End-to-End Autonomous Driving Systems
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dimlioglu_Scaling-Aware_Data_Selection_for_End-to-End_Autonomous_Driving_Systems_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dimlioglu_Scaling-Aware_Data_Selection_for_End-to-End_Autonomous_Driving_Systems_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale deep learning models for physical AI applications depend on diverse training data
collection efforts. These models and correspondingly, the training data, must address the different
evaluation criteria necessary for the models to be deployable in real-world environments. Data
selection policies can guide the development of the training set, but current frameworks do not
account for the ambiguity in how data points affect different metrics. In this work, we propose
Mixture Optimization via Scaling-Aware Iterative Collection (MOSAIC), a general data selection
framework that operates by: (i) partitioning the dataset into domains; (ii) fitting neural scaling
laws from each data domain to the evaluation metrics; and (iii) optimizing a data mixture by
iteratively adding data from domains that maximize the change in metrics. We apply MOSAIC to
autonomous driving (AD), where an End-to-End (E2E) planner model is evaluated on the Extended
Predictive Driver Model Score (EPDMS), an aggregate of driving rule compliance metrics. Here, MOSAIC
outperforms a diverse set of baselines on EPDMS with up to 80% less data.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]

## Source note

- [[sources/0440 - Scaling-Aware Data Selection for End-to-End Autonomous Driving Systems]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dimlioglu, Tolga, Chang, Nadine, Shen, Maying, Mahmood, Rafid, Alvarez, Jose M.

