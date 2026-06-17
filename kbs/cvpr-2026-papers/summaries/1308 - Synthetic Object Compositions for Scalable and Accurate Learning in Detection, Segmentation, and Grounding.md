---
doc_type: short
full_text: sources/1308 - Synthetic Object Compositions for Scalable and Accurate Learning in Detection, Segmentation, and Grounding.md
---

# 1308. Synthetic Object Compositions for Scalable and Accurate Learning in Detection, Segmentation, and Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Synthetic Object Compositions for Scalable and Accurate Learning in Detection, Segmentation, and Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Synthetic_Object_Compositions_for_Scalable_and_Accurate_Learning_in_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Synthetic_Object_Compositions_for_Scalable_and_Accurate_Learning_in_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual grouping--operationalized through tasks such as instance segmentation, visual grounding, and
object detection--enables applications ranging from robotic perception to photo editing. These
fundamental problems in computer vision are powered by large-scale, painstakingly annotated
datasets. Despite their impact, these datasets are costly to build, biased in coverage, and
difficult to scale. Synthetic datasets offer a promising alternative but struggle with flexibility,
accuracy, and compositional diversity. We introduce SOC, an accurate and scalable data synthesis
pipeline via a novel object-centric composition strategy. It composes high-quality synthetic object
segments into new images using 3D geometric layout augmentation and camera configuration
augmentation with generative harmonization and mask-area-weighted blending, yielding accurate and
diverse masks, boxes, and referring expressions. Models trained on just 100K of our synthetic images
outperform those trained on larger real datasets (GRIT 20M, V3Det 200K) and synthetic pipelines
(Copy-Paste, X-Paste, SynGround, SegGen by +24-36%)--achieving +10.9 AP on LVIS and +8.4 NAcc on
gRefCOCO. SOC also enables controllable dataset construction for different use cases and boosts
performance in both low-data and closed-vocabulary scenarios. Augmenting LVIS and COCO with
synthetic object segments delivers strong performance across different real data scales and yields
even greater improvements when real data is extremely limited (+6.59 AP on 1% COCO data).
Furthermore, this controllability enables targeted data generation for intra-class referring, a
diagnostic grounding task we propose that requires fine-grained attribute discrimination.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1308 - Synthetic Object Compositions for Scalable and Accurate Learning in Detection, Segmentation, and Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Weikai, Zhang, Jieyu, Jia, Taoyang, Zheng, Chenhao, Gao, Ziqi, Park, Jae Sung, Krishna, Ranjay

