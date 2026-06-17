---
doc_type: short
full_text: sources/0836 - START - Traversing Sparse Footholds with Terrain Reconstruction.md
---

# 0836. START: Traversing Sparse Footholds with Terrain Reconstruction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** START: Traversing Sparse Footholds with Terrain Reconstruction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.13153v1
- PDF: https://arxiv.org/pdf/2512.13153v1

## Abstract-backed summary

Traversing terrains with sparse footholds like legged animals presents a promising yet challenging
task for quadruped robots, as it requires precise environmental perception and agile control to
secure safe foot placement while maintaining dynamic stability. Model-based hierarchical controllers
excel in laboratory settings, but suffer from limited generalization and overly conservative
behaviors. End-to-end learning-based approaches unlock greater flexibility and adaptability, but
existing state-of-the-art methods either rely on heightmaps that introduce noise and complex, costly
pipelines, or implicitly infer terrain features from egocentric depth images, often missing accurate
critical geometric cues and leading to inefficient learning and rigid gaits. To overcome these
limitations, we propose START, a single-stage learning framework that enables agile, stable
locomotion on highly sparse and randomized footholds. START leverages only low-cost onboard vision
and proprioception to accurately reconstruct local terrain heightmap, providing an explicit
intermediate representation to convey essential features relevant to sparse foothold regions. This
supports comprehensive environmental understanding and precise terrain assessment, reducing
exploration cost and accelerating skill acquisition. Experimental results demonstrate that START
achieves zero-shot transfer across diverse real-world scenarios, showcasing superior adaptability,
precise foothold placement, and robust locomotion.

## Key concepts

- [[concepts/adaptability-but|Adaptability But]]
- [[concepts/limited-generalization|Limited Generalization]]
- [[concepts/low-cost|Low Cost]]
- [[concepts/quadruped-robots|Quadruped Robots]]

## Source note

- [[sources/0836 - START - Traversing Sparse Footholds with Terrain Reconstruction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ruiqi Yu, Qianshi Wang, Hongyi Li, Zheng Jun, Zhicheng Wang, Jun Wu, Qiuguo Zhu

