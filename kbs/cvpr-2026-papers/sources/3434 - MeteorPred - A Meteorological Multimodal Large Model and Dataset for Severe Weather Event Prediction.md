---
doc_type: source
venue: CVPR 2026
paper_index: 3434
---

# 3434. MeteorPred: A Meteorological Multimodal Large Model and Dataset for Severe Weather Event Prediction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_MeteorPred_A_Meteorological_Multimodal_Large_Model_and_Dataset_for_Severe_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_MeteorPred_A_Meteorological_Multimodal_Large_Model_and_Dataset_for_Severe_CVPR_2026_paper.pdf
- Authors: Tang, Shuo, Xu, Jian, Zhang, Jiadong, Chen, Yi, Jin, Qizhao, Shen, Lingdong, Liu, Chenglin, Xiang, Shiming
- Local PDF: not downloaded

## Linked summary

- [[summaries/3434 - MeteorPred - A Meteorological Multimodal Large Model and Dataset for Severe Weather Event Prediction]]

## Concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Timely and accurate forecasts of severe weather events are essential for early warning and for
constraining downstream analysis and decision-making. Since severe weather events prediction still
depends on subjective, time-consuming expert interpretation, end-to-end "AI weather station" systems
are emerging but face three major challenges: (1) scarcity of severe weather event samples; (2)
imperfect alignment between high-dimensional meteorological data and textual warnings; (3) current
multimodal language models cannot effectively process high-dimensional meteorological inputs or
capture their complex spatiotemporal dependencies. To address these challenges, we introduce
MP-Bench, the first large-scale multimodal dataset for severe weather events prediction, comprising
421,363 pairs of raw multi-year meteorological data and corresponding text caption, covering a wide
range of severe weather scenarios. On top of this dataset, we develop a Meteorology Multimodal Large
Model (MMLM) that directly ingests 4D meteorological inputs. In addition, it is designed to
accommodate the unique characteristics of 4D meteorological data flow, incorporating three
plug-and-play adaptive fusion modules that enable dynamic feature extraction and integration across
temporal sequences, vertical pressure layers, and spatial dimensions. Extensive experiments on
MP-Bench show that MMLM achieves strong performance across multiple tasks, demonstrating effective
severe weather understanding and representing a key step toward automated, AI-driven severe weather
events forecasting systems.

