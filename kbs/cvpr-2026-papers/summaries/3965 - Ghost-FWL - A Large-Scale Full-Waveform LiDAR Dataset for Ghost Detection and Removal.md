---
doc_type: short
full_text: sources/3965 - Ghost-FWL - A Large-Scale Full-Waveform LiDAR Dataset for Ghost Detection and Removal.md
---

# 3965. Ghost-FWL: A Large-Scale Full-Waveform LiDAR Dataset for Ghost Detection and Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ghost-FWL: A Large-Scale Full-Waveform LiDAR Dataset for Ghost Detection and Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ikeda_Ghost-FWL_A_Large-Scale_Full-Waveform_LiDAR_Dataset_for_Ghost_Detection_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ikeda_Ghost-FWL_A_Large-Scale_Full-Waveform_LiDAR_Dataset_for_Ghost_Detection_and_CVPR_2026_paper.pdf

## Abstract-backed summary

LiDAR has become an essential sensing modality in autonomous driving, robotics, and smart-city
applications. However, ghost points (or ghost), which are false reflections caused by multi-path
laser returns from glass and reflective surfaces, severely degrade 3D mapping and localization
accuracy. Prior ghost removal rely on geometric consistency in dense point clouds, failing on mobile
LiDAR's sparse, dynamic data. We address this by exploiting full-waveform LiDAR (FWL), which
captures complete temporal intensity profiles rather than just peak distances, providing crucial
cues for distinguishing ghosts from genuine reflections in mobile scenarios. As this is a new task,
we present Ghost-FWL, the first and largest annotated mobile FWL dataset for ghost detection and
removal. Ghost-FWL comprises 24K frames across 10 diverse scenes with 7.5 billion peak-level
annotations, which is 100x larger than existing annotated FWL datasets. Experiments show that our
baseline outperforms existing methods in ghost removal accuracy, and our ghost removal further
enhance downstream tasks such as LiDAR-based SLAM (66% trajectory error reduction) and 3D object
detection (50x false positive reduction).

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/slam|SLAM]]

## Source note

- [[sources/3965 - Ghost-FWL - A Large-Scale Full-Waveform LiDAR Dataset for Ghost Detection and Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ikeda, Kazuma, Hara, Ryosei, Nagata, Rokuto, Sako, Ozora, Ding, Zihao, Kado, Takahiro, Fujioka, Ibuki, Beppu, Taro, Isogawa, Mariko, Yoshioka, Kentaro

