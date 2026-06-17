---
doc_type: short
full_text: sources/4011 - Temporal Inversion for Learning Interval Change in Chest X-Rays.md
---

# 4011. Temporal Inversion for Learning Interval Change in Chest X-Rays

**Source type:** CVPR 2026 accepted paper
**Paper title:** Temporal Inversion for Learning Interval Change in Chest X-Rays
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ko_Temporal_Inversion_for_Learning_Interval_Change_in_Chest_X-Rays_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ko_Temporal_Inversion_for_Learning_Interval_Change_in_Chest_X-Rays_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in vision-language pretraining have enabled strong medical foundation models, yet
most analyze radiographs in isolation, overlooking the key clinical task of comparing prior and
current images to assess interval change. For chest radiographs (CXRs), capturing interval change is
essential, as radiologists must evaluate not only the static appearance of findings but also how
they evolve over time. We introduce TILA (Temporal Inversion-aware Learning and Alignment), a simple
yet effective framework that uses temporal inversion, reversing image pairs, as a supervisory signal
to enhance the sensitivity of existing temporal vision--language models to directional change. TILA
integrates inversion-aware objectives across pretraining, fine-tuning, and inference, complementing
conventional appearance modeling with explicit learning of temporal order. We also propose a unified
evaluation protocol to assess order sensitivity and consistency under temporal inversion, and
introduce MS-CXR-T_retrieval, a retrieval evaluation set constructed through a general protocol that
can be applied to any temporal CXR dataset. Experiments on public datasets and real-world hospital
cohorts demonstrate that TILA consistently improves progression classification and temporal
embedding alignment when applied to multiple existing architectures.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4011 - Temporal Inversion for Learning Interval Change in Chest X-Rays]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ko, Hanbin, Jeon, Kyeongmin, Choi, Doowoong, Park, Chang Min

