---
doc_type: short
full_text: sources/2901 - Consensus vs. Controversy - Mapping the Decision Space Where Architectures Diverge.md
---

# 2901. Consensus vs. Controversy: Mapping the Decision Space Where Architectures Diverge

**Source type:** CVPR 2026 accepted paper
**Paper title:** Consensus vs. Controversy: Mapping the Decision Space Where Architectures Diverge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Consensus_vs._Controversy_Mapping_the_Decision_Space_Where_Architectures_Diverge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Consensus_vs._Controversy_Mapping_the_Decision_Space_Where_Architectures_Diverge_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern computer vision models from different architecture families, e.g., CNNs, Vision Transformers,
and MLP-Mixers, achieve remarkably similar aggregate performance on standard benchmarks, masking
potential systematic differences in how they process visual information. We introduce a simple yet
revealing framework to identify where pretrained model families diverge: by systematically mapping
the high-disagreement tail versus the low-disagreement tail of the image distribution. Analyzing 12
pretrained models spanning three architecture families on ImageNet validation set, we discover that
controversial images exhibit approximately 4.5xhigher disagreement than consensus images
(Controversy Score: 4.46). Despite mean accuracy around 80%, models show structured disagreement
patterns: within-family agreement exceeds cross-family agreement, with CNNs and ViTs forming
distinct clusters while MLPs show lower overall alignment. Crucially, only the top 10% most
controversial images drive the majority of architectural divergence, constituting a small but
informationally dense subset that reveals fundamental differences masked by aggregate metrics. Our
analysis demonstrates that architectural choice matters most on this concentrated controversy space,
providing researchers with actionable guidance for model selection and ensemble construction.

## Key concepts

- [[concepts/slam|SLAM]]

## Source note

- [[sources/2901 - Consensus vs. Controversy - Mapping the Decision Space Where Architectures Diverge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Minhyeok

