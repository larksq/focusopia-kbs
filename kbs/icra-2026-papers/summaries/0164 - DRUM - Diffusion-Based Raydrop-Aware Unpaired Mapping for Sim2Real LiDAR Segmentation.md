---
doc_type: short
full_text: sources/0164 - DRUM - Diffusion-Based Raydrop-Aware Unpaired Mapping for Sim2Real LiDAR Segmentation.md
---

# 0164. DRUM: Diffusion-Based Raydrop-Aware Unpaired Mapping for Sim2Real LiDAR Segmentation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DRUM: Diffusion-Based Raydrop-Aware Unpaired Mapping for Sim2Real LiDAR Segmentation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.26263v1
- PDF: https://arxiv.org/pdf/2603.26263v1

## Abstract-backed summary

LiDAR-based semantic segmentation is a key component for autonomous mobile robots, yet large-scale
annotation of LiDAR point clouds is prohibitively expensive and time-consuming. Although simulators
can provide labeled synthetic data, models trained on synthetic data often underperform on
real-world data due to a data-level domain gap. To address this issue, we propose DRUM, a novel
Sim2Real translation framework. We leverage a diffusion model pre-trained on unlabeled real-world
data as a generative prior and translate synthetic data by reproducing two key measurement
characteristics: reflectance intensity and raydrop noise. To improve sample fidelity, we introduce a
raydrop-aware masked guidance mechanism that selectively enforces consistency with the input
synthetic data while preserving realistic raydrop noise induced by the diffusion prior. Experimental
results demonstrate that DRUM consistently improves Sim2Real performance across multiple
representations of LiDAR data. The project page is available at https://miya-tomoya.github.io/drum.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/pre-trained|Pre Trained]]

## Source note

- [[sources/0164 - DRUM - Diffusion-Based Raydrop-Aware Unpaired Mapping for Sim2Real LiDAR Segmentation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tomoya Miyawaki, Kazuto Nakashima, Yumi Iwashita, Ryo Kurazume

