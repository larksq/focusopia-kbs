---
doc_type: short
full_text: sources/0966 - BUSSARD - Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection.md
---

# 0966. BUSSARD: Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** BUSSARD: Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schween_BUSSARD_Normalizing_Flows_for_Bijective_Universal_Scene-Specific_Anomalous_Relationship_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schween_BUSSARD_Normalizing_Flows_for_Bijective_Universal_Scene-Specific_Anomalous_Relationship_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0966 - BUSSARD - Normalizing Flows for Bijective Universal Scene-Specific Anomalous Relationship Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Schween, Melissa, Kruse, Mathis, Rosenhahn, Bodo

