---
doc_type: short
full_text: sources/3454 - Revisiting the Necessity of Full Accuracy - Weakly Supervised Object-Level Offset Correction for Misaligned Building Labels.md
---

# 3454. Revisiting the Necessity of Full Accuracy: Weakly Supervised Object-Level Offset Correction for Misaligned Building Labels

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting the Necessity of Full Accuracy: Weakly Supervised Object-Level Offset Correction for Misaligned Building Labels
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Revisiting_the_Necessity_of_Full_Accuracy_Weakly_Supervised_Object-Level_Offset_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Revisiting_the_Necessity_of_Full_Accuracy_Weakly_Supervised_Object-Level_Offset_CVPR_2026_paper.pdf

## Abstract-backed summary

Google Earth imagery, combined with building footprint databases, offers an efficient way to
construct localized building datasets. However, the lack of orthorectification in these images leads
to spatial misalignments between annotations and their corresponding roof locations. Adopting such
misaligned data directly for model training can severely degrade segmentation performance. To
address the challenge, we propose an Object-based Multi-stage Alignment Framework (OMAF) that
generates high-quality corrected labels with minimal manual intervention. OMAF first employs a
prior-regularized self-alignment method to produce high-confidence, object-level offset
pseudo-labels, which are then used to train an instance-level offset regression model for label
refinement. Experimental results on the challenging datasets demonstrate that OMAF effectively
corrects misalignments and consistently boosts the mIoU of all baseline models by up to 40.6%. This
work provides a practical and cost-effective solution for large-scale dataset construction and
domain adaptation. Our code and dataset are publicly available at
https://github.com/dayunyan/OMAF-Building-Alignment.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3454 - Revisiting the Necessity of Full Accuracy - Weakly Supervised Object-Level Offset Correction for Misaligned Building Labels]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Junda, Liu, Yanmeng, Zeng, Xiangqiang, Wu, Jinrong, Qu, Ying, Zhang, Libao

