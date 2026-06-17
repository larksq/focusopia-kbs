---
doc_type: short
full_text: sources/3341 - SparseWorld-TC - Trajectory-Conditioned Sparse Occupancy World Model.md
---

# 3341. SparseWorld-TC: Trajectory-Conditioned Sparse Occupancy World Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** SparseWorld-TC: Trajectory-Conditioned Sparse Occupancy World Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_SparseWorld-TC_Trajectory-Conditioned_Sparse_Occupancy_World_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_SparseWorld-TC_Trajectory-Conditioned_Sparse_Occupancy_World_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper introduces a novel architecture for trajectory-conditioned forecasting of future 3D scene
occupancy. In contrast to methods that rely on variational autoencoders (VAEs) to generate discrete
occupancy tokens, which inherently limit representational capacity, our approach predicts
multi-frame future occupancy in an end-to-end manner directly from raw image features. Inspired by
the success of attention-based transformer architectures in foundational vision and language models
such as GPT and VGGT, we employ a sparse occupancy representation that bypasses the intermediate
bird's eye view (BEV) projection and its explicit geometric priors. This design allows the
transformer to capture spatiotemporal dependencies more effectively. By avoiding both the
finite-capacity constraint of discrete tokenization and the structural limitations of BEV
representations, our method achieves state-of-the-art performance on the nuScenes benchmark for 1-3
second occupancy forecasting, outperforming existing approaches by a significant margin.
Furthermore, it demonstrates robust scene dynamics understanding, consistently delivering high
accuracy under arbitrary future trajectory conditioning.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3341 - SparseWorld-TC - Trajectory-Conditioned Sparse Occupancy World Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Jiayuan, Zhao, Yiming, Guo, Zhenglong, Pan, Yong, Hou, Wenbo, Hao, Zhihui, Zhan, Kun, Chen, Qijun

