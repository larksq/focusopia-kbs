---
doc_type: short
full_text: sources/2588 - DiT-Distill - Open-Set Fine-Grained Retrieval via Generative Curriculum Knowledge.md
---

# 2588. DiT-Distill: Open-Set Fine-Grained Retrieval via Generative Curriculum Knowledge

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiT-Distill: Open-Set Fine-Grained Retrieval via Generative Curriculum Knowledge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_DiT-Distill_Open-Set_Fine-Grained_Retrieval_via_Generative_Curriculum_Knowledge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_DiT-Distill_Open-Set_Fine-Grained_Retrieval_via_Generative_Curriculum_Knowledge_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-set fine-grained retrieval (OSFR) is a challenging task where models must generalize to unseen
subcategories. Existing methods often fail this, as they embed category-specific semantics from
closed-set training labels. Recently, diffusion transformers (DiT) have shown promise by encoding
attribute-centric, generative curriculum knowledge that is agnostic to these labels. However, the
vanilla DiT is not optimized for fine-grained visual discrepancies and its massive size makes
deployment infeasible. To solve this, we propose DiT-Distill, a framework to first refine and then
distill this knowledge. We introduce a conditional discrepancy refinement strategy to fine-tune the
DiT, forcing it to focus on discrepancy-aware, attribute-centric details rather than holistic
context. Subsequently, a generative curriculum distillation mechanism transfers this refined,
hierarchical knowledge from multiple diffusion timesteps of the DiT into a lightweight backbone
using a generative infusion module and a curriculum alignment loss. This process results in an
efficient retrieval model that enables DiT-free inference. Extensive experiments show DiT-Distill
achieves state-of-the-art performance on open-set fine-grained datasets.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2588 - DiT-Distill - Open-Set Fine-Grained Retrieval via Generative Curriculum Knowledge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Xin, Tang, Hao, Cao, Meiqi, Gao, Junyao, Shen, Fei, Li, Zechao

