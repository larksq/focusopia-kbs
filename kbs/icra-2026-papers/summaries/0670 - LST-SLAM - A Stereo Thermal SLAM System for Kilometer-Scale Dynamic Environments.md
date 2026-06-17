---
doc_type: short
full_text: sources/0670 - LST-SLAM - A Stereo Thermal SLAM System for Kilometer-Scale Dynamic Environments.md
---

# 0670. LST-SLAM: A Stereo Thermal SLAM System for Kilometer-Scale Dynamic Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LST-SLAM: A Stereo Thermal SLAM System for Kilometer-Scale Dynamic Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.20925v1
- PDF: https://arxiv.org/pdf/2602.20925v1

## Abstract-backed summary

Thermal cameras offer strong potential for robot perception under challenging illumination and
weather conditions. However, thermal Simultaneous Localization and Mapping (SLAM) remains difficult
due to unreliable feature extraction, unstable motion tracking, and inconsistent global pose and map
construction, particularly in dynamic large-scale outdoor environments. To address these challenges,
we propose LST-SLAM, a novel large-scale stereo thermal SLAM system that achieves robust performance
in complex, dynamic scenes. Our approach combines self-supervised thermal feature learning, stereo
dual-level motion tracking, and geometric pose optimization. We also introduce a semantic-geometric
hybrid constraint that suppresses potentially dynamic features lacking strong inter-frame geometric
consistency. Furthermore, we develop an online incremental bag-of-words model for loop closure
detection, coupled with global pose optimization to mitigate accumulated drift. Extensive
experiments on kilometer-scale dynamic thermal datasets show that LST-SLAM significantly outperforms
recent representative SLAM systems, including AirSLAM and DROID-SLAM, in both robustness and
accuracy.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0670 - LST-SLAM - A Stereo Thermal SLAM System for Kilometer-Scale Dynamic Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zeyu Jiang, Kuan Xu, Changhao Chen

