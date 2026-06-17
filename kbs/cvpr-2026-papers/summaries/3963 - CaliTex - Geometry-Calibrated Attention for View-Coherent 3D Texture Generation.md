---
doc_type: short
full_text: sources/3963 - CaliTex - Geometry-Calibrated Attention for View-Coherent 3D Texture Generation.md
---

# 3963. CaliTex: Geometry-Calibrated Attention for View-Coherent 3D Texture Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaliTex: Geometry-Calibrated Attention for View-Coherent 3D Texture Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_CaliTex_Geometry-Calibrated_Attention_for_View-Coherent_3D_Texture_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_CaliTex_Geometry-Calibrated_Attention_for_View-Coherent_3D_Texture_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite major advances brought by diffusion-based models, current 3D texture generation systems
remain hindered by cross-view inconsistency -- textures that appear convincing from one viewpoint
often fail to align across others. We find that this issue arises from attention ambiguity, where
unstructured full attention is applied indiscriminately across tokens and modalities, causing
geometric confusion and unstable appearance-structure coupling.To address this, we introduce
CaliTex, a framework of geometry-calibrated attention that explicitly aligns attention with 3D
structure.It introduces two modules: Part-Aligned Attention that enforces spatial alignment across
semantically matched parts, and Condition-Routed Attention which routes appearance information
through geometry-conditioned pathways to maintain spatial fidelity.Coupled with a two-stage
diffusion transformer, CaliTex makes geometric coherence an inherent behavior of the network rather
than a byproduct of optimization.Empirically, CaliTex produces seamless and view-consistent textures
and outperforms both open-source and commercial baselines.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3963 - CaliTex - Geometry-Calibrated Attention for View-Coherent 3D Texture Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Chenyu, Chen, Hongze, Bao, Jingzhi, Zhu, Lingting, Zhang, Runze, Chen, Weikai, Hu, Zeyu, Yin, Yingda, Luo, Keyang, Wang, Xin

