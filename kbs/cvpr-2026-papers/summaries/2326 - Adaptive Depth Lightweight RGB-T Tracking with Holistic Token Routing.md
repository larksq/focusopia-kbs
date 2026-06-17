---
doc_type: short
full_text: sources/2326 - Adaptive Depth Lightweight RGB-T Tracking with Holistic Token Routing.md
---

# 2326. Adaptive Depth Lightweight RGB-T Tracking with Holistic Token Routing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Depth Lightweight RGB-T Tracking with Holistic Token Routing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_Adaptive_Depth_Lightweight_RGB-T_Tracking_with_Holistic_Token_Routing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_Adaptive_Depth_Lightweight_RGB-T_Tracking_with_Holistic_Token_Routing_CVPR_2026_paper.pdf

## Abstract-backed summary

The appeal of RGB-T tracking lies in its resilience when RGB fails under night scenes, glare, fog,
and partial occlusion. Despite notable accuracy gains, recent architectures emphasize deep fusion
and large parameter counts, driving up FLOPs and bandwidth. This computational burden constrains
real-time performance and limits scalability beyond high-end GPUs. To balance accuracy and
efficiency, we propose Adaptive Early-Exit (AEE): we augment the backbone with anytime heads and
pair them with a confidence-calibrated early-exit policy that halts inference at the earliest
reliable layer, skipping redundant computation. For cross-modal interaction, we design a
Holistic-Token-Guided Interaction (HTGI) module, where each modality is compressed into a compact
set of holistic state tokens and injected into the other modality's modeling stream without
layer-wise alignment, enabling targeted information exchange at extremely low cost. On RGB-T
benchmarks, the lightweight tracker substantially reduces latency while maintaining competitive
accuracy; on LasHeR, it achieves 70.2% precision and 56.3% success, running at 148.3 FPS on GPU,
50.2 FPS on CPU, and 28.7 FPS on an edge device.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/2326 - Adaptive Depth Lightweight RGB-T Tracking with Holistic Token Routing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Tian, Yang, Hongtao, Shi, Liangtao, Li, Jun, Hu, Xiantao, Yang, Jian, Tai, Ying

