---
doc_type: short
full_text: sources/1203 - Scal3R - Scalable Test-Time Training for Large-Scale 3D Reconstruction.md
---

# 1203. Scal3R: Scalable Test-Time Training for Large-Scale 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scal3R: Scalable Test-Time Training for Large-Scale 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Scal3R_Scalable_Test-Time_Training_for_Large-Scale_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Scal3R_Scalable_Test-Time_Training_for_Large-Scale_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper addresses the task of large-scale 3D scene reconstruction from long video sequences.
Recent feed-forward reconstruction models have shown promising results by directly regressing 3D
geometry from RGB images without explicit 3D priors or geometric constraints. However, these methods
often struggle to maintain reconstruction accuracy and consistency over long sequences due to
limited memory capacity and the inability to effectively capture global contextual cues. In
contrast, humans can naturally exploit the global understanding of the scene to inform local
perception. Motivated by this, we propose a novel neural global context representation that
efficiently compresses and retains long-range scene information, enabling the model to leverage
extensive contextual cues for enhanced reconstruction accuracy and consistency. The context
representation is realized through a set of lightweight neural sub-networks that are rapidly adapted
during test time via self-supervised objectives, which substantially increases memory capacity
without incurring significant computational overhead. The experiments on multiple large-scale
benchmarks, including the KITTI Odometry [??] and Oxford Spires [??] datasets, demonstrate the
effectiveness of our approach in handling ultra-large scenes, achieving leading pose accuracy and
state-of-the-art 3D reconstruction accuracy while maintaining efficiency. Code will be available at
https://zju3dv.github.io/scal3r.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/1203 - Scal3R - Scalable Test-Time Training for Large-Scale 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Tao, Yang, Peishan, Jin, Yudong, Cai, Yingfeng, Yin, Wei, Ren, Weiqiang, Zhang, Qian, Hua, Wei, Peng, Sida, Guo, Xiaoyang, Zhou, Xiaowei

