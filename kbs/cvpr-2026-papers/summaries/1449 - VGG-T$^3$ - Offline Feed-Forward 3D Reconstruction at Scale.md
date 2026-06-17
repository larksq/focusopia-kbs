---
doc_type: short
full_text: sources/1449 - VGG-T$^3$ - Offline Feed-Forward 3D Reconstruction at Scale.md
---

# 1449. VGG-T$^3$: Offline Feed-Forward 3D Reconstruction at Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGG-T$^3$: Offline Feed-Forward 3D Reconstruction at Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Elflein_VGG-T3_Offline_Feed-Forward_3D_Reconstruction_at_Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Elflein_VGG-T3_Offline_Feed-Forward_3D_Reconstruction_at_Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a scalable 3D reconstruction model that addresses a critical limitation in offline
feed-forward methods: their computational and memory requirements grow quadratically w.r.t. the
number of input images. Our approach is built on the key insight that this bottleneck stems from the
varying-length Key-Value (KV) space representation of scene geometry, which we distill into a
fixed-size Multi-Layer Perceptron (MLP) via test-time training. Our VGG-T^3 (Visual Geometry
Grounded Test Time Training) scales linearly w.r.t. the number of input views, similar to online
models, and reconstructs a 1k image collection in just 54 seconds, achieving a 11.6xspeed-up over
baselines that rely on softmax attention. Since our method retains global scene aggregation
capability, our point map reconstruction error outperforming other linear-time methods by large
margins. Finally, we demonstrate visual localization capabilities of our model by querying the scene
representation with unseen images.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1449 - VGG-T$^3$ - Offline Feed-Forward 3D Reconstruction at Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Elflein, Sven, Li, Ruilong, Agostinho, Sérgio, Gojcic, Zan, Leal-Taixé, Laura, Zhou, Qunjie, Osep, Aljosa

