---
doc_type: short
full_text: sources/2711 - Generalizable Knowledge Distillation from Vision Foundation Models for Semantic Segmentation.md
---

# 2711. Generalizable Knowledge Distillation from Vision Foundation Models for Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalizable Knowledge Distillation from Vision Foundation Models for Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_Generalizable_Knowledge_Distillation_from_Vision_Foundation_Models_for_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_Generalizable_Knowledge_Distillation_from_Vision_Foundation_Models_for_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Knowledge distillation (KD) has been widely applied in semantic segmentation to compress large
models, but conventional approaches primarily preserve in-domain accuracy while neglecting
out-of-domain generalization, which is essential under distribution shifts. This limitation becomes
more severe with the emergence of vision foundation models (VFMs): although VFMs exhibit strong
robustness on unseen data, distilling them with conventional KD often compromises this ability. We
propose Generalizable Knowledge Distillation (GKD), a multi-stage framework that explicitly enhances
generalization. GKD decouples representation learning from task learning. In the first stage, the
student acquires domain-agnostic representations through selective feature distillation, and in the
second stage, these representations are frozen for task adaptation, thereby mitigating overfitting
to visible domains. To further support transfer, we introduce a query-based soft distillation
mechanism, where student features act as queries to teacher representations to selectively retrieve
transferable spatial knowledge from VFMs. Extensive experiments on five domain generalization
benchmarks demonstrate that GKD consistently outperforms existing KD methods, achieving average
gains of +1.9% in foundation-to-foundation (F2F) and +10.6% in foundation-to-local (F2L)
distillation. The code will be available at https://github.com/Younger-hua/GKD.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2711 - Generalizable Knowledge Distillation from Vision Foundation Models for Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lv, Chonghua, Zhao, Dong, Wang, Shuang, Quan, Dou, Huyan, Ning, Sebe, Nicu, Zhong, Zhun

