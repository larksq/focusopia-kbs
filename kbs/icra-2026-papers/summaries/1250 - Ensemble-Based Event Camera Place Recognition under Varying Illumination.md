---
doc_type: short
full_text: sources/1250 - Ensemble-Based Event Camera Place Recognition under Varying Illumination.md
---

# 1250. Ensemble-Based Event Camera Place Recognition under Varying Illumination

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Ensemble-Based Event Camera Place Recognition under Varying Illumination
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.01968v2
- PDF: https://arxiv.org/pdf/2509.01968v2

## Abstract-backed summary

Compared to conventional cameras, event cameras provide a high dynamic range and low latency,
offering greater robustness to rapid motion and challenging lighting conditions. Although the
potential of event cameras for visual place recognition (VPR) has been established, developing
robust VPR frameworks under severe illumination changes remains an open research problem. In this
paper, we introduce an ensemble-based approach to event camera place recognition that combines
sequence-matched results from multiple event-to-frame reconstructions, VPR feature extractors, and
temporal resolutions. Unlike previous event-based ensemble methods, which only utilise temporal
resolution, our broader fusion strategy delivers significantly improved robustness under varied
lighting conditions (e.g., afternoon, sunset, night), achieving a 57% relative improvement in
Recall@1 across day-night transitions. We evaluate our approach on two long-term driving datasets
(with 8 km per traverse) without metric subsampling, thereby preserving natural variations in speed
and stop duration that influence event density. We also conduct a comprehensive analysis of key
design choices, including binning strategies, polarity handling, reconstruction methods, and feature
extractors, to identify the most critical components for robust performance. Additionally, we
propose a modification to the standard sequence matching framework that enhances performance at
longer sequence lengths. To facilitate future research, we will release our codebase and
benchmarking framework.

## Key concepts

- [[concepts/has-been|Has Been]]
- [[concepts/long-term|Long Term]]
- [[concepts/low-latency|Low Latency]]
- [[concepts/that-combines|That Combines]]

## Source note

- [[sources/1250 - Ensemble-Based Event Camera Place Recognition under Varying Illumination]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Therese Joseph, Tobias Fischer, Michael Milford

