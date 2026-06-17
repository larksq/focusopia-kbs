---
doc_type: short
full_text: sources/0172 - ZipMap - Linear-Time Stateful 3D Reconstruction via Test-Time Training.md
---

# 0172. ZipMap: Linear-Time Stateful 3D Reconstruction via Test-Time Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** ZipMap: Linear-Time Stateful 3D Reconstruction via Test-Time Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_ZipMap_Linear-Time_Stateful_3D_Reconstruction_via_Test-Time_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_ZipMap_Linear-Time_Stateful_3D_Reconstruction_via_Test-Time_Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Feed-forward transformer models have driven rapid progress in 3D vision, but state-of-the-art
methods such as VGGT and \pi^3 have a computational cost that scales quadratically with the number
of input images, making them inefficient when applied to large image collections.
Sequential-reconstruction approaches reduce this cost but sacrifice reconstruction quality. We
introduce ZipMap, a stateful feed-forward model that achieves linear-time, bidirectional 3D
reconstruction while matching or surpassing the accuracy of quadratic-time methods. ZipMap employs
test-time training layers to zip an entire image collection into a compact hidden scene state in a
single forward pass, enabling reconstruction of over 700 frames in under 10 seconds on a single H100
GPU, more than 20x faster than state-of-the-art methods such as VGGT. Moreover, we demonstrate the
benefits of having a stateful representation in real-time scene-state querying and its extension to
sequential streaming reconstruction.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/0172 - ZipMap - Linear-Time Stateful 3D Reconstruction via Test-Time Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Haian, Wu, Rundi, Zhang, Tianyuan, Gao, Ruiqi, Barron, Jonathan T., Snavely, Noah, Hołyński, Aleksander

