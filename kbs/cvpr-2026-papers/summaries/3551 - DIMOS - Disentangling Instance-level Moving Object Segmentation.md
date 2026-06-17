---
doc_type: short
full_text: sources/3551 - DIMOS - Disentangling Instance-level Moving Object Segmentation.md
---

# 3551. DIMOS: Disentangling Instance-level Moving Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DIMOS: Disentangling Instance-level Moving Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_DIMOS_Disentangling_Instance-level_Moving_Object_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_DIMOS_Disentangling_Instance-level_Moving_Object_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Moving instance segmentation (MIS) attracts increasing attention due to its broad applications in
traffic surveillance, autonomous driving, and animal tracking. Event cameras record asynchronous
brightness changes, providing high temporal resolution and dynamic range, which makes them highly
sensitive to motion information. By fusing event and image features, motion cues from events can
complement spatial details from images, enhancing the performance of MIS. However, current
multimodal MIS methods still struggle to segment small moving instances, as event cameras often
yield sparse features under limited resolution. Moreover, event features entangle appearance
attributes with motion cues, which further restricts effective cross-modal fusion. To address these
challenges, we first propose a dual-disentangling feature extraction framework that separates and
extracts appearance and motion information within both image and event modalities, thereby improving
feature density. Subsequently, a multi-granularity cross-modal alignment is introduced to align
distributionally and semantically consistent features across modalities, enabling more effective
fusion with rich spatial and temporal details. The experiment results demonstrate that our method
achieves state-of-the-art performance in multimodal MIS, especially for small instances under
challenging conditions such as fast motion and low-light settings.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3551 - DIMOS - Disentangling Instance-level Moving Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Hongxiang, Ren, Hongwei, Lin, Xiaopeng, Huang, Yulong, Xie, Zeke, Cheng, Bojun

