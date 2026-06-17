---
doc_type: short
full_text: sources/1693 - WHU-MARS - A Multispectral Aerial-Ground Benchmark Towards Any-Scenario Person Re-Identification.md
---

# 1693. WHU-MARS: A Multispectral Aerial-Ground Benchmark Towards Any-Scenario Person Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** WHU-MARS: A Multispectral Aerial-Ground Benchmark Towards Any-Scenario Person Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_WHU-MARS_A_Multispectral_Aerial-Ground_Benchmark_Towards_Any-Scenario_Person_Re-Identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_WHU-MARS_A_Multispectral_Aerial-Ground_Benchmark_Towards_Any-Scenario_Person_Re-Identification_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent person re-identification (ReID) leverages heterogeneous sensing with multiple modalities and
viewpoints to improve robustness across diverse conditions. However, most approaches target
predefined scenario pairs (e.g., visible-infrared or aerial-ground) and train separate task-specific
models. In contrast, real-world systems often query against galleries that cover all scenarios,
making such designs inefficient and complex to deploy. To bridge this gap, we introduce Any-Scenario
ReID (AS-ReID): given a query from any (modality, viewpoint) scenario, a single model retrieves the
same identity from a heterogeneous gallery spanning all scenarios. Progress toward AS-ReID is
limited by two factors: (i) the lack of a real-world-aligned benchmark with broad scenario coverage,
and (ii) the challenge of learning representations with strong intra-identity cohesion and
inter-identity discrimination under diverse scenarios. To this end, we construct WHU-MARS, a
multispectral aerial-ground benchmark with 2,337 identities and 434,620 images captured by RGB,
near-infrared, and thermal infrared cameras on both ground and UAV platforms. WHU-MARS spans
day-night, multiple seasons, and diverse weather, enabling AS-ReID as well as conventional ReID
tasks. We further propose the Unified Alignment and Discrimination (UAD) framework. Progressive
Center Alignment (ProCA) aggregates multi-view features into modality centers and then aligns them
toward identity centers to reduce scenario bias. Global Prototype Discrimination (GPD) contrasts
samples against global identity prototypes to enforce large-margin discrimination. Extensive
experiments highlight the challenges of WHU-MARS and demonstrate the effectiveness of UAD on
AS-ReID.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/1693 - WHU-MARS - A Multispectral Aerial-Ground Benchmark Towards Any-Scenario Person Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yuxuan, Zhou, Zhongao, Yang, Bin, Li, He, Liang, Jian, Chen, Jun, Du, Bo, Ye, Mang

