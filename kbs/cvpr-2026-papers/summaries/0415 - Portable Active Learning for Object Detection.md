---
doc_type: short
full_text: sources/0415 - Portable Active Learning for Object Detection.md
---

# 0415. Portable Active Learning for Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Portable Active Learning for Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sharma_Portable_Active_Learning_for_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sharma_Portable_Active_Learning_for_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Annotating bounding boxes is costly and limits the scalability of object detection. This challenge
is compounded by the need to preserve high accuracy while minimizing manual effort in real-world
applications. Prior active learning methods often depend on model features or modify detector
internals and training schedules, increasing integration overhead. Moreover, they rarely jointly
exploit the benefits of image-level signals, class-imbalance cues, and instance-level uncertainty
for comprehensive selection. We present Portable Active Learning (PAL), a detector-agnostic, easily
portable framework that operates solely on inference outputs. PAL combines class-wise instance
uncertainty with image-level diversity to guide data selection. At each round, PAL trains
lightweight class-specific logistic classifiers to distinguish true from false positives, producing
entropy-based uncertainty scores for proposals. Candidate images are then refined using global image
entropy, class diversity, and image similarity, yielding batches that are both informative and
diverse. PAL requires no changes to model internals or training pipelines, ensuring broad
compatibility across detectors. Extensive experiments on COCO, PASCAL VOC, and BDD100K demonstrate
that PAL consistently improves label efficiency and detection accuracy compared to existing active
learning baselines, making it a practical solution for scalable and cost-effective deployment of
object detection in real-world settings.

## Key concepts

- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0415 - Portable Active Learning for Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sharma, Rashi, Bersamin, Justin Timothy C., Subramanian, Karthikk

