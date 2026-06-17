---
doc_type: short
full_text: sources/0616 - CVA - Context-aware Video-text Alignment for Video Temporal Grounding.md
---

# 0616. CVA: Context-aware Video-text Alignment for Video Temporal Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** CVA: Context-aware Video-text Alignment for Video Temporal Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Moon_CVA_Context-aware_Video-text_Alignment_for_Video_Temporal_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Moon_CVA_Context-aware_Video-text_Alignment_for_Video_Temporal_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Context-aware Video-text Alignment (CVA), a novel framework to address a significant
challenge in video temporal grounding: achieving temporally sensitive video-text alignment that
remains robust to irrelevant background context. %CVA integrates complementary data-centric and
architectural innovations to enhance contextual robustness. Our framework is built on three key
components. First, we propose Query-aware Context Diversification (QCD), a new data augmentation
strategy that ensures only semantically unrelated content is mixed in. It builds a video-text
similarity-based pool of replacement clips to simulate diverse contexts while preventing the false
negative caused by query-agnostic mixing. Second, we introduce the Context-invariant Boundary
Discrimination (CBD) loss, a contrastive loss that enforces semantic consistency at challenging
temporal boundaries, making their representations robust to contextual shifts and hard negatives.
Third, we introduce the Context-enhanced Transformer Encoder (CTE), a hierarchical architecture that
combines windowed self-attention and bidirectional cross-attention with learnable queries to capture
multi-scale temporal context. Through the synergy of these data-centric and architectural
enhancements, CVA achieves state-of-the-art performance on major VTG benchmarks, including
QVHighlights and Charades-STA. Notably, our method achieves a significant improvement of
approximately 5 points in Recall@1 (R1) scores over state-of-the-art methods, highlighting its
effectiveness in mitigating false negatives.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0616 - CVA - Context-aware Video-text Alignment for Video Temporal Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Moon, Sungho, Lee, Seunghun, Seo, Jiwan, Im, Sunghoon

