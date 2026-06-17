---
doc_type: short
full_text: sources/3413 - ReSAM - Refine, Requery, and Reinforce - Self-Prompting Point-Supervised Segmentation for Remote Sensing Images.md
---

# 3413. ReSAM: Refine, Requery, and Reinforce: Self-Prompting Point-Supervised Segmentation for Remote Sensing Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReSAM: Refine, Requery, and Reinforce: Self-Prompting Point-Supervised Segmentation for Remote Sensing Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Subhani_ReSAM_Refine_Requery_and_Reinforce_Self-Prompting_Point-Supervised_Segmentation_for_Remote_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Subhani_ReSAM_Refine_Requery_and_Reinforce_Self-Prompting_Point-Supervised_Segmentation_for_Remote_CVPR_2026_paper.pdf

## Abstract-backed summary

Interactive segmentation models such as the Segment Anything Model (SAM) have demonstrated
remarkable generalization on natural images, but they perform suboptimally on remote sensing imagery
(RSI) due to severe domain shifts and the scarcity of dense annotations. To address this limitation,
we propose a point-supervised, self-prompting framework that adapts SAM to RSI using only sparse
point annotations. Our method employs a Refine-Requery-Reinforce loop, in which coarse pseudo-masks
are generated from initial points (Refine), improved with self-constructed box prompts (Requery),
and embeddings are aligned with Soft Semantic Alignment (SSA) to mitigate error propagation.
(Reinforce). Without relying on full-mask supervision, our approach progressively enhances SAM's
segmentation quality and domain robustness through self-guided prompt adaptation. We evaluate our
proposed method on three RSI benchmark datasets, WHU, HRSID, and NWPU VHR-10, demonstrating that it
consistently outperforms pretrained SAM and recent point-supervised segmentation methods. Compared
to the fully supervised model, our approach reduces the performance gap to 1.3% (WHU), 4.9% (HRSID),
and 8.5% (NWPU) while relying only on 1-point annotations. Our results demonstrate that
self-prompting and semantic alignment provide an efficient path towards scalable, point-level
adaptation of foundation segmentation models for remote sensing applications.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3413 - ReSAM - Refine, Requery, and Reinforce - Self-Prompting Point-Supervised Segmentation for Remote Sensing Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Subhani, Muhammad Naseer

