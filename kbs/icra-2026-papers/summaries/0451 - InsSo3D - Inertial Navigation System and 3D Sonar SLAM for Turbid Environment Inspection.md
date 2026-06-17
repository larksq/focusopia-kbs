---
doc_type: short
full_text: sources/0451 - InsSo3D - Inertial Navigation System and 3D Sonar SLAM for Turbid Environment Inspection.md
---

# 0451. InsSo3D: Inertial Navigation System and 3D Sonar SLAM for Turbid Environment Inspection

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** InsSo3D: Inertial Navigation System and 3D Sonar SLAM for Turbid Environment Inspection
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.05805v2
- PDF: https://arxiv.org/pdf/2601.05805v2

## Abstract-backed summary

This paper presents InsSo3D, an accurate and efficient method for large-scale 3D Simultaneous
Localisation and Mapping (SLAM) using a 3D Sonar and an Inertial Navigation System (INS). Unlike
traditional sonar, which produces 2D images containing range and azimuth information but lacks
elevation information, 3D Sonar produces a 3D point cloud, which therefore does not suffer from
elevation ambiguity. We introduce a robust and modern SLAM framework adapted to the 3D Sonar data
using INS as prior, detecting loop closure and performing pose graph optimisation. We evaluated
InsSo3D performance inside a test tank with access to ground truth data and in an outdoor flooded
quarry. Comparisons to reference trajectories and maps obtained from an underwater motion tracking
system and visual Structure From Motion (SFM) demonstrate that InsSo3D efficiently corrects odometry
drift. The average trajectory error is below 21cm during a 50-minute-long mission, producing a map
of 10m by 20m with a 9cm average reconstruction error, enabling safe inspection of natural or
artificial underwater structures even in murky water conditions.

## Key concepts

- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0451 - InsSo3D - Inertial Navigation System and 3D Sonar SLAM for Turbid Environment Inspection]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Simon Archieri, Ahmet Cinar, Shu Pan, Jonatan Scharff Willners, Michele Grimaldi, Ignacio Carlucho, Yvan Petillot

