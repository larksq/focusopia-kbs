---
doc_type: short
full_text: sources/1318 - Parallax to Align Them All - An OmniParallax Attention Mechanism for Distributed Multi-View Image Compression.md
---

# 1318. Parallax to Align Them All: An OmniParallax Attention Mechanism for Distributed Multi-View Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parallax to Align Them All: An OmniParallax Attention Mechanism for Distributed Multi-View Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Parallax_to_Align_Them_All_An_OmniParallax_Attention_Mechanism_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Parallax_to_Align_Them_All_An_OmniParallax_Attention_Mechanism_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view image compression (MIC) aims to achieve high compression efficiency by exploiting
inter-image correlations, playing a crucial role in 3D applications. As a subfield of MIC,
distributed multi-view image compression (DMIC) offers performance comparable to MIC while
eliminating the need for inter-view information at the encoder side.However, existing methods in
DMIC typically treat all images equally, overlooking the varying degrees of correlation between
different views during decoding, which leads to suboptimal coding performance. To address this
limitation, we propose a novel OmniParallax Attention Mechanism (OPAM), which is a general mechanism
for explicitly modeling correlations and aligned features between arbitrary pairs of information
sources.Building upon OPAM, we propose a Parallax Multi Information Fusion Module (PMIFM) to
adaptively integrate information from different sources. PMIFM is incorporated into both the joint
decoder and the entropy model to construct our end-to-end DMIC framework, ParaHydra.Extensive
experiments demonstrate that ParaHydra is the first DMIC method to significantly surpass
state-of-the-art MIC codecs, while maintaining low computational overhead. Performance gains become
more pronounced as the number of input views increases. Compared with LDMIC, ParaHydra achieves
bitrate savings of 19.72\% on WildTrack(3) and up to 24.18\% on WildTrack(6), while significantly
improving coding efficiency (as much as 65xin decoding and 34xin encoding).

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1318 - Parallax to Align Them All - An OmniParallax Attention Mechanism for Distributed Multi-View Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Haotian, Long, Feiyue, Yu, Yixin, Xue, Jian, Tang, Haocheng, Xu, Tongda, Shi, Zhenning, Wang, Yan, Ma, Siwei, Zhang, Jiaqi

