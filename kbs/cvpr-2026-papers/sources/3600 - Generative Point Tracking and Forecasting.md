---
doc_type: source
venue: CVPR 2026
paper_index: 3600
---

# 3600. Generative Point Tracking and Forecasting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Generative_Point_Tracking_and_Forecasting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Generative_Point_Tracking_and_Forecasting_CVPR_2026_paper.pdf
- Authors: Lu, Xuanchen, Cao, Ang, Feng, Chao, Owens, Andrew
- Local PDF: not downloaded

## Linked summary

- [[summaries/3600 - Generative Point Tracking and Forecasting]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Abstract

Motion forecasting predicts where points will move in the future, while motion tracking predicts
where they are in the present. Despite these similarities, existing approaches to the two problems
are quite different. In this paper, we propose a unified model that can address both tasks. We train
a causal, video-conditioned flow matching model to predict point positions. The resulting model can
easily toggle between point tracking to forecasting by changing its visual signal. Despite our
model's simplicity, we find that it outperforms prior work in point forecasting and obtains
performance that is competitive with the state-of-the-art on the TAP-Vid benchmark.

