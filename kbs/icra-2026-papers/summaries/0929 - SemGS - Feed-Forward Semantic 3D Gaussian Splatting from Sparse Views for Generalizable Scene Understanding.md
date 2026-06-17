---
doc_type: short
full_text: sources/0929 - SemGS - Feed-Forward Semantic 3D Gaussian Splatting from Sparse Views for Generalizable Scene Understanding.md
---

# 0929. SemGS: Feed-Forward Semantic 3D Gaussian Splatting from Sparse Views for Generalizable Scene Understanding

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SemGS: Feed-Forward Semantic 3D Gaussian Splatting from Sparse Views for Generalizable Scene Understanding
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02548v1
- PDF: https://arxiv.org/pdf/2603.02548v1

## Abstract-backed summary

Semantic understanding of 3D scenes is essential for robots to operate effectively and safely in
complex environments. Existing methods for semantic scene reconstruction and semantic-aware novel
view synthesis often rely on dense multi-view inputs and require scene-specific optimization,
limiting their practicality and scalability in real-world applications. To address these challenges,
we propose SemGS, a feed-forward framework for reconstructing generalizable semantic fields from
sparse image inputs. SemGS uses a dual-branch architecture to extract color and semantic features,
where the two branches share shallow CNN layers, allowing semantic reasoning to leverage textural
and structural cues in color appearance. We also incorporate a camera-aware attention mechanism into
the feature extractor to explicitly model geometric relationships between camera viewpoints. The
extracted features are decoded into dual-Gaussians that share geometric consistency while preserving
branch-specific attributes, and further rasterized to synthesize semantic maps under novel
viewpoints. Additionally, we introduce a regional smoothness loss to enhance semantic coherence.
Experiments show that SemGS achieves state-of-the-art performance on benchmark datasets, while
providing rapid inference and strong generalization capabilities across diverse synthetic and
real-world scenarios.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/semantic-understanding|Semantic Understanding]]

## Source note

- [[sources/0929 - SemGS - Feed-Forward Semantic 3D Gaussian Splatting from Sparse Views for Generalizable Scene Understanding]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sheng Ye, Zhen-Hui Dong, Ruoyu Fan, Tian Lv, Yong-Jin Liu

