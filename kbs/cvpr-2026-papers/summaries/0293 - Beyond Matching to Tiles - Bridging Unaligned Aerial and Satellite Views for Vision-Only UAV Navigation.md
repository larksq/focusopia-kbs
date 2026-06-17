---
doc_type: short
full_text: sources/0293 - Beyond Matching to Tiles - Bridging Unaligned Aerial and Satellite Views for Vision-Only UAV Navigation.md
---

# 0293. Beyond Matching to Tiles: Bridging Unaligned Aerial and Satellite Views for Vision-Only UAV Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Matching to Tiles: Bridging Unaligned Aerial and Satellite Views for Vision-Only UAV Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Beyond_Matching_to_Tiles_Bridging_Unaligned_Aerial_and_Satellite_Views_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Beyond_Matching_to_Tiles_Bridging_Unaligned_Aerial_and_Satellite_Views_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in cross-view geo-localization (CVGL) methods have shown strong potential for
supporting unmanned aerial vehicle (UAV) navigation in GNSS-denied environments. However, existing
work predominantly focuses on matching UAV views to onboard map tiles, which introduces an inherent
trade-off between accuracy and storage overhead, and overlooks the importance of the UAV's heading
during navigation. Moreover, the substantial discrepancies and varying overlaps in cross-view
scenarios have been insufficiently considered, limiting their generalization to real-world
scenarios. In this paper, we present Bearing-UAV, a purely vision-driven cross-view navigation
method that jointly predicts UAV absolute location and heading from neighboring features, enabling
accurate, lightweight, and robust navigation in the wild. Our method leverages global and local
structural features and explicitly encodes relative spatial relationships, making it robust to
cross-view variations, misalignment, and feature-sparse conditions. We also present Bearing-UAV-90k,
a multi-city benchmark for evaluating cross-view localization and navigation. Extensive experiments
show encouraging results that Bearing-UAV yields lower localization errors than previous
matching/retrieval paradigms across diverse terrains. Our code is publicly available at
https://github.com/liukejia121/bearinguav.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/0293 - Beyond Matching to Tiles - Bridging Unaligned Aerial and Satellite Views for Vision-Only UAV Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Kejia, Zhou, Haoyang, Xu, Ruoyu, Wang, Peicheng, Song, Mingli, Zhang, Haofei

