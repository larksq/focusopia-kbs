---
doc_type: short
full_text: sources/0306 - Exploring Single Domain Generalization of LiDAR-Based Semantic Segmentation under Imperfect Labels.md
---

# 0306. Exploring Single Domain Generalization of LiDAR-Based Semantic Segmentation under Imperfect Labels

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Exploring Single Domain Generalization of LiDAR-Based Semantic Segmentation under Imperfect Labels
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.09035v2
- PDF: https://arxiv.org/pdf/2510.09035v2

## Abstract-backed summary

Accurate perception is critical for vehicle safety, with LiDAR as a key enabler in autonomous
driving. To ensure robust performance across environments, sensor types, and weather conditions
without costly re-annotation, domain generalization in LiDAR-based 3D semantic segmentation is
essential. However, LiDAR annotations are often noisy due to sensor imperfections, occlusions, and
human errors. Such noise degrades segmentation accuracy and is further amplified under domain
shifts, threatening system reliability. While noisy-label learning is well-studied in images, its
extension to 3D LiDAR segmentation under domain generalization remains largely unexplored, as the
sparse and irregular structure of point clouds limits direct use of 2D methods. To address this gap,
we introduce the novel task Domain Generalization for LiDAR Semantic Segmentation under Noisy Labels
(DGLSS-NL) and establish the first benchmark by adapting three representative noisy-label learning
strategies from image classification to 3D segmentation. However, we find that existing noisy-label
learning approaches adapt poorly to LiDAR data. We therefore propose DuNe, a dual-view framework
with strong and weak branches that enforce feature-level consistency and apply cross-entropy loss
based on confidence-aware filtering of predictions. Our approach shows state-of-the-art performance
by achieving 56.86% mIoU on SemanticKITTI, 42.28% on nuScenes, and 52.58% on SemanticPOSS under 10%
symmetric label noise, with an overall Arithmetic Mean (AM) of 49.57% and Harmonic Mean (HM) of
48.50%, thereby demonstrating robust domain generalization in DGLSS-NL tasks. The code is available
on our project page.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/limited-generalization|Limited Generalization]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0306 - Exploring Single Domain Generalization of LiDAR-Based Semantic Segmentation under Imperfect Labels]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Weitong Kong, Zichao Zeng, Di Wen, Jiale Wei, Kunyu Peng, June Moh Goo, Jan Boehm, Rainer Stiefelhagen

