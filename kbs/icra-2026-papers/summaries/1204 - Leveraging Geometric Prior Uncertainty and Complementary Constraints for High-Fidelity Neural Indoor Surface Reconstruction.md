---
doc_type: short
full_text: sources/1204 - Leveraging Geometric Prior Uncertainty and Complementary Constraints for High-Fidelity Neural Indoor Surface Reconstruction.md
---

# 1204. Leveraging Geometric Prior Uncertainty and Complementary Constraints for High-Fidelity Neural Indoor Surface Reconstruction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Leveraging Geometric Prior Uncertainty and Complementary Constraints for High-Fidelity Neural Indoor Surface Reconstruction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.23926v1
- PDF: https://arxiv.org/pdf/2602.23926v1

## Abstract-backed summary

Neural implicit surface reconstruction with signed distance function has made significant progress,
but recovering fine details such as thin structures and complex geometries remains challenging due
to unreliable or noisy geometric priors. Existing approaches rely on implicit uncertainty that
arises during optimization to filter these priors, which is indirect and inefficient, and masking
supervision in high-uncertainty regions further leads to under-constrained optimization. To address
these issues, we propose GPU-SDF, a neural implicit framework for indoor surface reconstruction that
leverages geometric prior uncertainty and complementary constraints. We introduce a self-supervised
module that explicitly estimates prior uncertainty without auxiliary networks. Based on this
estimation, we design an uncertainty-guided loss that modulates prior influence rather than
discarding it, thereby retaining weak but informative cues. To address regions with high prior
uncertainty, GPU-SDF further incorporates two complementary constraints: an edge distance field that
strengthens boundary supervision and a multi-view consistency regularization that enforces geometric
coherence. Extensive experiments confirm that GPU-SDF improves the reconstruction of fine details
and serves as a plug-and-play enhancement for existing frameworks. Source code will be available at
https://github.com/IRMVLab/GPU-SDF

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/challenging-due|Challenging Due]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/prior-work-has|Prior Work Has]]

## Source note

- [[sources/1204 - Leveraging Geometric Prior Uncertainty and Complementary Constraints for High-Fidelity Neural Indoor Surface Reconstruction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Qiyu Feng, Jiwei Shan, Shing Shin Cheng, Hesheng Wang

