---
doc_type: source
venue: CVPR 2026
paper_index: 3491
---

# 3491. From Infusion to Assimilation Distillation for Medical Image Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_From_Infusion_to_Assimilation_Distillation_for_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_From_Infusion_to_Assimilation_Distillation_for_Medical_Image_Segmentation_CVPR_2026_paper.pdf
- Authors: Hong, Jiankang, Luo, Ye, Liu, Yinan, Yuan, Junsong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3491 - From Infusion to Assimilation Distillation for Medical Image Segmentation]]

## Concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Although foundation models (e.g. SAM) perform remarkably in medical image segmentation, its high
computational complexity limits deployment. Knowledge distillation (KD) allows lightweight models to
inherit the representational capabilities of large models, thereby mitigating this issue. Existing
KD methods enhance student performance, but due to teacher-student different feature advantages,
they neglect to internalize and integrate student's semantic information adaptively after knowledge
transfer, causing poor knowledge assimilation and limiting gains and generalization. To address this
limitation, we propose a novel medical image segmentation framework, which is infusion to
assimilation distillation (IAD). In Knowledge Infusion Stage (KIS), to semantically align
teacher-student prediction distributions, soft-label distillation is combined with class-weighted
prototype alignment strategy. In Knowledge Assimilation Stage (KAS), to promote adaptively semantic
assimilation, a contrastive semantic self-optimization strategy refines student predictions through
positive and negative sample pairs and imposes reverse constraints on encoder features to enhance
semantic consistency. IAD achieves DICE gains of 4.32% on Synapse, 1.85% on ACDC, and 2.42% on Polyp
datasets, and delivers an average 4.16% generalization gain on ISIC2018, PH2, BUSI, and STU
datasets, outperforming mainstream KD methods. Code is available at https://github.com/hjklearn/IAD.

