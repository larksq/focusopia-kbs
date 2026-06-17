---
doc_type: short
full_text: sources/0668 - SMVRT - Implicit Human 3D Modeling Using Sparse Multi-View Volumetric Reconstruction with Transformer Fusion.md
---

# 0668. SMVRT: Implicit Human 3D Modeling Using Sparse Multi-View Volumetric Reconstruction with Transformer Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** SMVRT: Implicit Human 3D Modeling Using Sparse Multi-View Volumetric Reconstruction with Transformer Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_SMVRT_Implicit_Human_3D_Modeling_Using_Sparse_Multi-View_Volumetric_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_SMVRT_Implicit_Human_3D_Modeling_Using_Sparse_Multi-View_Volumetric_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, the community has witnessed significant progress in human modeling from single or
multi-view inputs. However, these approaches often rely on guessing the occluded regions through
either generative models or template fitting. In this work, we address these challenges by exploring
optimal fusion strategies using only sparse multi-view inputs. We propose SMVRT, an end-to-end
implicit 3D reconstruction framework for sparse multi-view human modeling. Our key contribution lies
in the fusion blocks at three stages of the network. First, local and global features alternative
fusion modules are designed to enhance 2D features. Second, attentional fusion is performed on
warped multi-view and multi-level 2D features to form 3D feature grid. The feature grid aggregates
spatially coherent multi-view features by 3D regularization. Third, attentional 2D-3D feature
aggregation generates the enhanced latent embeddings for query points to decode occupancies.
Experiments on the THUman 2.0/2.1, MultiGarment and MultiHuman datasets demonstrate that our system
significantly outperforms state-of-the-art methods both qualitatively and quantitatively.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0668 - SMVRT - Implicit Human 3D Modeling Using Sparse Multi-View Volumetric Reconstruction with Transformer Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Chuanmao, Zhao, Chenxi, Duan, Ye

