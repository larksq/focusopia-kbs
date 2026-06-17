---
doc_type: short
full_text: sources/1640 - Uncertainty-Aware Knowledge Distillation for Multimodal Large Language Models.md
---

# 1640. Uncertainty-Aware Knowledge Distillation for Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uncertainty-Aware Knowledge Distillation for Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Uncertainty-Aware_Knowledge_Distillation_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Uncertainty-Aware_Knowledge_Distillation_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Knowledge distillation establishes a learning paradigm that leverages both data supervision and
teacher guidance. However, determining the optimal balance between learning from data and learning
from the teacher is challenging, as some samples may be noisy while others are subject to teacher
uncertainty. This motivates the need for adaptively balancing data and teacher supervision. We
propose Beta-weighted Knowledge Distillation (Beta-KD), an uncertainty-aware distillation framework
that adaptively modulates how much the student relies on teacher guidance. Specifically, we
formulate teacher-student learning from a unified Bayesian perspective and interpret teacher
supervision as a Gibbs prior over student activations. This yields a closed-form, uncertainty-aware
weighting mechanism and supports arbitrary distillation objectives and their combinations. Extensive
experiments are conducted on multimodal VQA benchmarks by distilling a student Vision-Language Model
from a large teacher VLM. The results demonstrate that Beta-KD consistently outperforms existing
knowledge distillation methods. Code is available at https://github.com/Jingchensun/beta-kd.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1640 - Uncertainty-Aware Knowledge Distillation for Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Jingchen, Han, Shaobo, Patel, Deep, Kohno, Wataru, Jin, Can, Chen, Changyou

