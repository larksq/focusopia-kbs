---
doc_type: short
full_text: sources/3601 - Dual-branch Distilled Transformer for Efficient Asymmetric UAV Tracking.md
---

# 3601. Dual-branch Distilled Transformer for Efficient Asymmetric UAV Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual-branch Distilled Transformer for Efficient Asymmetric UAV Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Dual-branch_Distilled_Transformer_for_Efficient_Asymmetric_UAV_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Dual-branch_Distilled_Transformer_for_Efficient_Asymmetric_UAV_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Given the real-time demands of UAV tracking, many methods simplify the backbone to reduce
computation, but this often weakens feature representation and degrades performance in complex
scenarios. To alleviate this issue, we propose EATrack, an efficient and asymmetric UAV tracking
framework centered around a teacher-guided dual-branch distillation strategy that enhances the
feature expressiveness of the lightweight student model. Specifically, EATrack investigates two
complementary perspectives of knowledge transfer: a spatially focused feature-level distillation
that compensates for weakened representations by guiding the student to learn strong target
representations, and a prediction-level distillation that enhances spatial localization by learning
the teacher's capability of accurate target localization. Furthermore, to enhance robustness against
appearance variations, we introduce a fine-grained target-aware distillation strategy that
selectively transfers the teacher's target modeling capacity to the student. A temporal adaptation
module is incorporated at inference to enhance robustness over time. Experiments on five UAV
benchmarks demonstrate that EATrack achieves a favorable balance between accuracy and speed, with
EATrack-DeiT improving average success rate by 1.2% over the previous SOTA while running at 241.9
FPS on GPU.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/uav-perception|UAV Perception]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/3601 - Dual-branch Distilled Transformer for Efficient Asymmetric UAV Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Hongtao, Zhong, Bineng, Liang, Qihua, Zheng, Yaozong, Hu, Xiantao, Xue, Yuanliang, Song, Shuxiang

