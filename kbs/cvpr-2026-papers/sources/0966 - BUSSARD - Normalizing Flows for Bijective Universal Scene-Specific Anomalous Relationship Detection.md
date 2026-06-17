---
doc_type: source
venue: CVPR 2026
paper_index: 966
---

# 0966. BUSSARD: Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schween_BUSSARD_Normalizing_Flows_for_Bijective_Universal_Scene-Specific_Anomalous_Relationship_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schween_BUSSARD_Normalizing_Flows_for_Bijective_Universal_Scene-Specific_Anomalous_Relationship_Detection_CVPR_2026_paper.pdf
- Authors: Schween, Melissa, Kruse, Mathis, Rosenhahn, Bodo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0966 - BUSSARD - Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

We propose Bijective Universal Scene-Specific Anomalous Relationship Detection (BUSSARD), a
normalizing flow-based model for detecting anomalous relations in scene graphs, generated from
images. Our work follows a multimodal approach, embedding object and relationship tokens from scene
graphs with a language model to leverage semantic knowledge from the real world. A normalizing flow
model is used to learn bijective transformations that map object-relation-object triplets from scene
graphs to a simple base distribution (typically Gaussian), allowing anomaly detection through
likelihood estimation. We evaluate our approach on the SARD dataset containing office and dining
room scenes. Our method achieves around 10% better AUROC results compared to the current
state-of-the-art model, while simultaneously being five times faster. Through ablation studies, we
demonstrate superior robustness and universality, particularly regarding the use of synonyms, with
our model maintaining stable performance while the baseline shows 17.5% deviation. This work
demonstrates the strong potential of learning-based methods for relationship anomaly detection in
scene graphs. Our code is available at https://github.com/mschween/BUSSARD.

