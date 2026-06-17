---
doc_type: short
full_text: sources/0969 - WideDepth - Millimeter-Accurate Benchmark for Fisheye Depth Estimation.md
---

# 0969. WideDepth: Millimeter-Accurate Benchmark for Fisheye Depth Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** WideDepth: Millimeter-Accurate Benchmark for Fisheye Depth Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.24074v1
- PDF: https://arxiv.org/pdf/2605.24074v1

## Abstract-backed summary

Fisheye cameras are increasingly adopted in robotics for near-field manipulation, navigation, and
immersive perception, yet indoor depth benchmarks with accurate ground truth are still missing. To
address this, we introduce WideDepth - the first indoor dataset for fisheye depth estimation,
featuring 101 scenes containing 5K high-resolution stereo pairs labeled with millimeter-level ground
truth depth and disparity. Our dataset also includes paired pinhole and fisheye samples across
varying fields of view and baselines in both horizontal and vertical stereo setups. We further
propose a method to adapt pinhole-trained stereo models to fisheye images and introduce a novel
stereo fisheye image generation pipeline based on high-resolution LiDAR scans. Leveraging these
methods, we thoroughly evaluate state-of-the-art monocular depth, stereo matching, and depth
completion models on our benchmark. Additionally, we provide 18K LiDAR-derived sparse depth training
samples, achieving up to a 62% performance boost on fisheye data when fine-tuning pinhole-based
stereo models. In summary, the high precision and versatility of our benchmark set a strong
foundation for advancing research in fisheye depth estimation and robotics perception. Project page:
https://ilyaind.github.io/WideDepth

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/high-resolution|High Resolution]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0969 - WideDepth - Millimeter-Accurate Benchmark for Fisheye Depth Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ilia Indyk, Ignat Penshin, Ivan Sosin, Maxim Monastyrny, Aleksei Valenkov, Ilya Makarov

