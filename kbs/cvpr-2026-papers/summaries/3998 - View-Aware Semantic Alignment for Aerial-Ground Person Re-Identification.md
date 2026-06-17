---
doc_type: short
full_text: sources/3998 - View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification.md
---

# 3998. View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_View-Aware_Semantic_Alignment_for_Aerial-Ground_Person_Re-Identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_View-Aware_Semantic_Alignment_for_Aerial-Ground_Person_Re-Identification_CVPR_2026_paper.pdf

## Abstract-backed summary

Aerial-Ground Person Re-Identification (AGPReID) remains highly challenging due to drastic viewpoint
variations between drones and fixed cameras. Existing methods typically follow a view-invariant
paradigm, aligning shared features across views to achieve robustness. However, view-invariant
inherently enforces part-level alignment, which ignores view-specific cues and discriminative
identity information. To this end, this work proposes ViSA (View-aware Semantic Alignment), a
view-aware framework that achieves cross-view semantic consistency containing an Expert-driven Token
Generation Module (ETGM) and a Dual-branch Local Fusion Module (DLFM). Technically, the former
constructs a set of view-aware experts to generate adaptive semantic queries that perceive
viewpoint-specific patterns, while the latter leverages graph reasoning to extract and align local
regions responsive to different experts under varying viewpoints. Extensive experiments on three
large-scale AGPReID benchmarks including AG-ReID.v2, CARGO and LAGPeR demonstrate that ViSA
consistently achieves superior performance, with a notable 10.06% mAP improvement on the challenging
CARGO cross-view protocol. The code will be available.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/3998 - View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Quan, Cai, Zeqiang, Zhao, Peiming, Wu, Jingze, Wu, Cailun, Chen, Hongbo, Lai, Jianhuang

