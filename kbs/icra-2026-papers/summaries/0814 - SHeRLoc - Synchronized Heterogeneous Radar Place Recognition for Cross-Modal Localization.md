---
doc_type: short
full_text: sources/0814 - SHeRLoc - Synchronized Heterogeneous Radar Place Recognition for Cross-Modal Localization.md
---

# 0814. SHeRLoc: Synchronized Heterogeneous Radar Place Recognition for Cross-Modal Localization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SHeRLoc: Synchronized Heterogeneous Radar Place Recognition for Cross-Modal Localization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.15175v2
- PDF: https://arxiv.org/pdf/2506.15175v2

## Abstract-backed summary

Despite the growing adoption of radar in robotics, the majority of research has been confined to
homogeneous sensor types, overlooking the integration and cross-modality challenges inherent in
heterogeneous radar technologies. This leads to significant difficulties in generalizing across
diverse radar data types, with modality-aware approaches that could leverage the complementary
strengths of heterogeneous radar remaining unexplored. To bridge these gaps, we propose SHeRLoc, the
first deep network tailored for heterogeneous radar, which utilizes RCS polar matching to align
multimodal radar data. Our hierarchical optimal transport-based feature aggregation method generates
rotationally robust multi-scale descriptors. By employing FFT-similarity-based data mining and
adaptive margin-based triplet loss, SHeRLoc enables FOV-aware metric learning. SHeRLoc achieves an
order of magnitude improvement in heterogeneous radar place recognition, increasing recall@1 from
below 0.1 to 0.9 on a public dataset and outperforming state of-the-art methods. Also applicable to
LiDAR, SHeRLoc paves the way for cross-modal place recognition and heterogeneous sensor SLAM. The
supplementary materials and source code are available at
https://sites.google.com/view/radar-sherloc.

## Key concepts

- [[concepts/has-been|Has Been]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0814 - SHeRLoc - Synchronized Heterogeneous Radar Place Recognition for Cross-Modal Localization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hanjun Kim, Minwoo Jung, Wooseong Yang, Ayoung Kim

