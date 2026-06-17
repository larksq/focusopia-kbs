---
doc_type: source
venue: CVPR 2026
paper_index: 1313
---

# 1313. SMV-EAR: Bring Spatiotemporal Multi-View Representation Learning into Efficient Event-Based Action Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_SMV-EAR_Bring_Spatiotemporal_Multi-View_Representation_Learning_into_Efficient_Event-Based_Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_SMV-EAR_Bring_Spatiotemporal_Multi-View_Representation_Learning_into_Efficient_Event-Based_Action_CVPR_2026_paper.pdf
- Authors: Fan, Rui, Hao, Weidong, Guan, Juntao, Rui, Lai, Wu, Tong, Zeng, Fanhong, Gu, Lin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1313 - SMV-EAR - Bring Spatiotemporal Multi-View Representation Learning into Efficient Event-Based Action Recognition]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Event cameras action recognition (EAR) offers compelling privacy-protecting and efficiency
advantages, where temporal motion dynamics is of great importance. Existing spatiotemporal
multi-view representation learning (SMVRL) methods for event-based object recognition (EOR) offer
promising solutions by projecting H-W-T events alone spatial axis H and W, yet are limited by its
translation-variant spatial binning representation and naive early concatenation fusion
architecture. This paper reexamines the key SMVRL design stages for EAR and propose: (i) a
principled spatiotemporal multi-view representation through translation-invariant dense conversion
of sparse events, (ii) a dual-branch, dynamic fusion architecture that models sample-wise
complementarity between motion features from different views, and (iii) a bio-inspired temporal
warping augmentation that mimics speed variability of real-world human actions. On three challenging
EAR datasets of HARDVS, DailyDVS-200 and THU-EACT-50-CHL, we show +7.0%, +10.7%, and +10.2% Top-1
accuracy gains over existing SMVRL EOR method with surprising 30.1% reduced parameters and 35.7%
lower computations, establishing our framework as a novel and powerful EAR paradigm. Code are
avaliable in https://github.com/Fineshawray/SMV-EAR.

