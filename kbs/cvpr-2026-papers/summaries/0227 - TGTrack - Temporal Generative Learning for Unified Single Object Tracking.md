---
doc_type: short
full_text: sources/0227 - TGTrack - Temporal Generative Learning for Unified Single Object Tracking.md
---

# 0227. TGTrack: Temporal Generative Learning for Unified Single Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** TGTrack: Temporal Generative Learning for Unified Single Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_TGTrack_Temporal_Generative_Learning_for_Unified_Single_Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_TGTrack_Temporal_Generative_Learning_for_Unified_Single_Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing single object trackers typically treat temporal modeling superficially by passing limited
inter-frame information, such as propagated tokens or template updates, without intrinsic temporal
supervision learning. To address this limitation, we propose TGTrack, a new unified tracking
framework that incorporates a temporally generative supervision task to guide the model in learning
temporal dynamics. The core of TGTrack is a temporally generative learning paradigm equipped with a
transformer-based generative decoder, which consists of a gated fusion module and an autoregressive
prediction mechanism. This joint design enables the model to infer future scenarios from preceding
information, thereby improving its ability to model both visual appearance and temporal dynamics.
Furthermore, we introduce a time token embedding to explicitly encode the temporal position of each
frame. Experiments on 11 benchmarks spanning five modalities show that TGTrack achieves
state-of-the-art performance in robust unified tracking. For instance, TGTrack-B384 achieves an AUC
of 75.3% on LaSOT. Code is available at https://github.com/wtg1/TGTrack.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/0227 - TGTrack - Temporal Generative Learning for Unified Single Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Geng, Wanting, Chen, Xin, Sun, Chuanyu, Zhao, Jie, Kang, Ben, Wang, Dong, Lu, Huchuan

