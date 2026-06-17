---
doc_type: short
full_text: sources/1062 - Above and Below - Heterogeneous Multi-Robot SLAM across Surface and Underwater Domains.md
---

# 1062. Above and Below: Heterogeneous Multi-Robot SLAM across Surface and Underwater Domains

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Above and Below: Heterogeneous Multi-Robot SLAM across Surface and Underwater Domains
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.09811v1
- PDF: https://arxiv.org/pdf/2605.09811v1

## Abstract-backed summary

Multi-robot simultaneous localization and mapping (SLAM) is a fundamental task in multi-robot
operations. Robots must have a common understanding of their location and that of their team members
to complete coordinated actions. However, multi-robot SLAM between Uncrewed Surface Vessels (USVs)
and Autonomous Underwater Vehicles (AUVs) has primarily been achieved through acoustic pinging
between robots to retrieve range measurements; a measurement technique requires that robots to be in
similar locations simultaneously, have an uninterrupted path for signal propagation, and may
necessitate synchronized clocks. This is especially challenging in complex, cluttered maritime
environments, where structures may impede signals. However, these same structures may be observable
above and below the water's surface, presenting an opportunity for inter-robot SLAM loop closure
between USV and AUV data streams. This work builds upon recent research on inter-robot SLAM loop
closure between USV and AUV data, extending it to propose a centralized multi-robot SLAM system.
Each robot performs its state estimation, and we detect loop closures between each AUV and the USV
data. These inter-robot loop closures are used to merge each robot's state estimate into a
centralized graph, yielding estimates for the whole time history of the USV and all AUVs in the
system. Validation is performed using real-world perceptual data in three different environments.
Results show improved errors for AUVs in the multi-robot SLAM system compared to single-robot SLAM
over the same trajectories. To our knowledge, this is the first instance of a multi-robot SLAM
system with AUVs and USVs built on loop closures rather than acoustic distance measurements.

## Key concepts

- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/1062 - Above and Below - Heterogeneous Multi-Robot SLAM across Surface and Underwater Domains]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: John McConnell, Armon Shariati, Paul Szenher, Yaxuan Li

