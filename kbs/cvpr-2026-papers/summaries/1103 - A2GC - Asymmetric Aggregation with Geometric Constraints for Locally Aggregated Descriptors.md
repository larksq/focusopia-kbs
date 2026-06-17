---
doc_type: short
full_text: sources/1103 - A2GC - Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors.md
---

# 1103. A2GC: Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors

**Source type:** CVPR 2026 accepted paper
**Paper title:** A2GC: Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_A2GC_Asymmetric_Aggregation_with_Geometric_Constraints_for_Locally_Aggregated_Descriptors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_A2GC_Asymmetric_Aggregation_with_Geometric_Constraints_for_Locally_Aggregated_Descriptors_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Place Recognition (VPR) aims to match query images against a database using visual cues.
State-of-the-art methods aggregate features from deep backbones to form global descriptors. Optimal
transport-based aggregation methods reformulate feature-to-cluster assignment as a transport
problem, but the standard Sinkhorn algorithm symmetrically treats source and target marginals,
limiting effectiveness when image features and cluster centers exhibit substantially different
distributions. We propose an asymmetric aggregation VPR method with geometric constraints for
locally aggregated descriptors, called A2GC-VPR. Our method employs row-column normalization
averaging with separate marginal calibration, enabling asymmetric matching that adapts to
distributional discrepancies in visual place recognition. Geometric constraints are incorporated
through learnable coordinate embeddings, computing compatibility scores fused with feature
similarities, thereby promoting spatially proximal features to the same cluster and enhancing
spatial awareness. Experimental results on MSLS, NordLand, and Pittsburgh datasets demonstrate
superior performance, validating the effectiveness of our approach in improving matching accuracy
and robustness. Our code is available at https://github.com/CV4RA/A2GC.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/human-motion-generation|Human Motion Generation]]

## Source note

- [[sources/1103 - A2GC - Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhenyu, Shang, Tianyi

