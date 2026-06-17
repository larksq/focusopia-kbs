---
doc_type: short
full_text: sources/1477 - Instruction-Guided Lesion Segmentation for Chest X-rays with Automatically Generated Large-Scale Dataset.md
---

# 1477. Instruction-Guided Lesion Segmentation for Chest X-rays with Automatically Generated Large-Scale Dataset

**Source type:** CVPR 2026 accepted paper
**Paper title:** Instruction-Guided Lesion Segmentation for Chest X-rays with Automatically Generated Large-Scale Dataset
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Instruction-Guided_Lesion_Segmentation_for_Chest_X-rays_with_Automatically_Generated_Large-Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Instruction-Guided_Lesion_Segmentation_for_Chest_X-rays_with_Automatically_Generated_Large-Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

The applicability of current lesion segmentation models for chest X-rays (CXRs) has been limited
both by a small number of target labels and the reliance on complex, expert-level text inputs,
creating a barrier to practical use. To address these limitations, we introduce instruction-guided
lesion segmentation (ILS), a medical-domain adaptation of referring image segmentation (RIS)
designed to segment diverse lesion types based on simple, user-friendly instructions. Under this
task, we construct MIMIC-ILS, the first large-scale instruction-answer dataset for CXR lesion
segmentation, using our fully automated multimodal pipeline that generates annotations from CXR
images and their corresponding reports. MIMIC-ILS contains 1.1M instruction-answer pairs derived
from 192K images and 91K unique segmentation masks, covering seven major lesion types. To
empirically demonstrate its utility, we present ROSALIA, a LISA model fine-tuned on the MIMIC-ILS
dataset. ROSALIA can segment diverse lesions and provide textual explanations in response to user
instructions. The model achieves high accuracy in our newly proposed task, highlighting the
effectiveness of our pipeline and the value of MIMIC-ILS as a foundational resource for pixel-level
CXR lesion grounding. The dataset and model are available at https://github.com/checkoneee/ROSALIA.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1477 - Instruction-Guided Lesion Segmentation for Chest X-rays with Automatically Generated Large-Scale Dataset]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Geon, Yoon, Hangyul, Shin, Hyunju, Park, Hyunki, Seo, Sang Hoon, Yang, Eunho, Choi, Edward

