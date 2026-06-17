---
doc_type: short
full_text: sources/3876 - Uni-Hema - Unified Model for Digital Hematopathology.md
---

# 3876. Uni-Hema: Unified Model for Digital Hematopathology

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uni-Hema: Unified Model for Digital Hematopathology
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rehman_Uni-Hema_Unified_Model_for_Digital_Hematopathology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rehman_Uni-Hema_Unified_Model_for_Digital_Hematopathology_CVPR_2026_paper.pdf

## Abstract-backed summary

Digital hematopathology requires cell-level analysis across diverse disease categories, including
malignant disorders (e.g., leukemia), infectious conditions (e.g., malaria), and non-malignant red
blood cell disorders (e.g., sickle cell disease). Whether single-task, vision-language, WSI-
optimized, or single-cell hematology models, these approaches share a key limitation: they cannot
provide unified, multi-task, multi-modal reasoning across the complexities of digital
hematopathology. To overcome these limitations, we propose Uni-Hema, a multi-task, unified model for
digital hematopathology integrating detection, classification, segmentation, morphology prediction,
and reasoning across multiple diseases. Uni-Hema leverages 46 publicly available datasets,
encompassing over 700K images and 21K question-answer pairs, and is built upon Hema-Former, a
multimodal module that bridges visual and linguistic representations at the hierarchy level for the
different tasks (detection, classification, segmentation, morphology, mask language modeling, and
visual question answering) at different granularities. Extensive experiments demonstrate that
Uni-Hema achieves comparable or superior performance compared to training on a single task and
single-dataset models, across diverse hematological tasks, while providing interpretable,
morphologically relevant insights at the single-cell level. Our framework establishes a new standard
for multi-task and multi-modal digital hematopathology. The code is available at
https://github.com/intelligentMachines-ITU/Uni-Hema

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3876 - Uni-Hema - Unified Model for Digital Hematopathology]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rehman, Abdul, Rasool, Iqra, Imran, Ayisha, Ali, Mohsen, Sultani, Waqas

