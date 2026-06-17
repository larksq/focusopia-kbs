---
doc_type: short
full_text: sources/0574 - Efficient Construction of Implicit Surface Models from a Single Image for Motion Generation.md
---

# 0574. Efficient Construction of Implicit Surface Models from a Single Image for Motion Generation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Efficient Construction of Implicit Surface Models from a Single Image for Motion Generation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.20681v3
- PDF: https://arxiv.org/pdf/2509.20681v3

## Abstract-backed summary

Implicit representations have been widely applied in robotics for obstacle avoidance and path
planning. In this paper, we explore the problem of constructing an implicit distance representation
from a single image. Past methods for implicit surface reconstruction, such as NeuS and its variants
generally require a large set of multi-view images as input, and require long training times. In
this work, we propose Fast Image-to-Neural Surface (FINS), a lightweight framework that can
reconstruct high-fidelity surfaces and SDF fields based on a single or a small set of images. FINS
integrates a multi-resolution hash grid encoder with lightweight geometry and color heads, making
the training via an approximate second-order optimizer highly efficient and capable of converging
within a few seconds. Additionally, we achieve the construction of a neural surface requiring only a
single RGB image, by leveraging pre-trained foundation models to estimate the geometry inherent in
the image. Our experiments demonstrate that under the same conditions, our method outperforms
state-of-the-art baselines in both convergence speed and accuracy on surface reconstruction and SDF
field estimation. Moreover, we demonstrate the applicability of FINS for robot surface following
tasks and show its scalability to a variety of benchmark datasets. Code is publicly available at
https://github.com/waynechu1109/FINS.

## Key concepts

- [[concepts/been-widely|Been Widely]]
- [[concepts/have-been|Have Been]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/0574 - Efficient Construction of Implicit Surface Models from a Single Image for Motion Generation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wei-Teng Chu, Tianyi Zhang, Matthew Johnson-Roberson, Weiming Zhi

