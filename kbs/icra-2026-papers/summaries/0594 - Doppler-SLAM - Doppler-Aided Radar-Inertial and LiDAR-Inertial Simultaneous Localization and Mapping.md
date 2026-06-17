---
doc_type: short
full_text: sources/0594 - Doppler-SLAM - Doppler-Aided Radar-Inertial and LiDAR-Inertial Simultaneous Localization and Mapping.md
---

# 0594. Doppler-SLAM: Doppler-Aided Radar-Inertial and LiDAR-Inertial Simultaneous Localization and Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Doppler-SLAM: Doppler-Aided Radar-Inertial and LiDAR-Inertial Simultaneous Localization and Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.11634v4
- PDF: https://arxiv.org/pdf/2504.11634v4

## Abstract-backed summary

Simultaneous localization and mapping (SLAM) is a critical capability for autonomous systems.
Traditional SLAM approaches, which often rely on visual or LiDAR sensors, face significant
challenges in adverse conditions such as low light or featureless environments. To overcome these
limitations, we propose a novel Doppler-aided radar-inertial and LiDAR-inertial SLAM framework that
leverages the complementary strengths of 4D radar, FMCW LiDAR, and inertial measurement units. Our
system integrates Doppler velocity measurements and spatial data into a tightly-coupled front-end
and graph optimization back-end to provide enhanced ego velocity estimation, accurate odometry, and
robust mapping. We also introduce a Doppler-based scan-matching technique to improve front-end
odometry in dynamic environments. In addition, our framework incorporates an innovative online
extrinsic calibration mechanism, utilizing Doppler velocity and loop closure to dynamically maintain
sensor alignment. Extensive evaluations on both public and proprietary datasets show that our system
significantly outperforms state-of-the-art radar-SLAM and LiDAR-SLAM frameworks in terms of accuracy
and robustness. To encourage further research, the code of our Doppler-SLAM and our dataset are
available at: https://github.com/Wayne-DWA/Doppler-SLAM.

## Key concepts

- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization|Simultaneous Localization]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0594 - Doppler-SLAM - Doppler-Aided Radar-Inertial and LiDAR-Inertial Simultaneous Localization and Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dong Wang, Hannes Haag, Daniel Casado Herraez, Stefan May, Cyrill Stachniss, Andreas Nüchter

