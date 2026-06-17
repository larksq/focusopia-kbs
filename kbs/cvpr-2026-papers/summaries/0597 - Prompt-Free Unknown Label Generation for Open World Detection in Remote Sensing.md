---
doc_type: short
full_text: sources/0597 - Prompt-Free Unknown Label Generation for Open World Detection in Remote Sensing.md
---

# 0597. Prompt-Free Unknown Label Generation for Open World Detection in Remote Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prompt-Free Unknown Label Generation for Open World Detection in Remote Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Azeem_Prompt-Free_Unknown_Label_Generation_for_Open_World_Detection_in_Remote_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Azeem_Prompt-Free_Unknown_Label_Generation_for_Open_World_Detection_in_Remote_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous object detection in remote sensing requires systems that can discover new categories and
assign them usable labels during deployment. Existing Open-World Object Detectors identify unknown
objects but leave them unnamed until manual annotation. In contrast, Open-Vocabulary Detectors
recognize unseen categories only with provided prompts at test time, lacking autonomous discovery or
naming. This work presents HSGDet, a detector that achieves both discovery and semantic assignment
at test time without external prompts. This method introduces DHGA that navigates a hierarchical
semantic graph to perform scene-conditioned coarse-to-fine classification of detected objects. It
leverages spatial co-occurrence patterns from surrounding scene context to produce classification
confidence scores. High-scoring regions are identified as known objects, while low-scoring regions
are flagged as unknown detections. Unknown regions pass to CR2T, which synthesizes text embeddings
by fusing visual features, hierarchical parents, and scene context, enabling prompt-free labeling
and vocabulary expansion. This approach enables prompt-free semantic labeling and supports
autonomous vocabulary expansion without requiring external models. Results demonstrate that HSGDet
outperforms state-of-the-art methods by a large margin of 6.6 points in Known mAP and 9.9 points in
Unknown Recall. It also reduces Wilderness Impact by 36%, enabling scalable and autonomous aerial
monitoring.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0597 - Prompt-Free Unknown Label Generation for Open World Detection in Remote Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Azeem, Abdullah, Wang, Ruisheng, Li, Qingquan, Siddique, Abubakar

