---
doc_type: short
full_text: sources/0603 - MS-Temba - Multi-Scale Temporal Mamba for Understanding Long Untrimmed Videos.md
---

# 0603. MS-Temba: Multi-Scale Temporal Mamba for Understanding Long Untrimmed Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** MS-Temba: Multi-Scale Temporal Mamba for Understanding Long Untrimmed Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sinha_MS-Temba_Multi-Scale_Temporal_Mamba_for_Understanding_Long_Untrimmed_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sinha_MS-Temba_Multi-Scale_Temporal_Mamba_for_Understanding_Long_Untrimmed_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Temporal Action Detection (TAD) in untrimmed videos poses significant challenges, particularly for
Activities of Daily Living (ADL) requiring models to (1) process long-duration videos, (2) capture
temporal variations in actions, and (3) simultaneously detect dense overlapping actions. Existing
CNN and Transformer-based approaches, struggle to jointly capture fine-grained detail and long-range
structure at scale. State-space Model (SSM) based Mamba offers powerful long-range modeling, but
naive application to TAD collapses fine-grained temporal structure and fails to account for the
challenges inherent to TAD. To this end, we propose Multi-Scale Temporal Mamba (MS-Temba), which
extends Mamba to TAD with newly introduced dilated SSMs. Each Temba block, comprising dilated SSMs
coupled with our proposed additional losses, enables the learning of discriminative representations
across temporal scales. A lightweight Multi-scale Mamba Fuser then unifies these multi-scale
features via SSM-based aggregation, yielding precise action-boundary localization. With only 17M
parameters, MS-Temba achieves state-of-the-art performance on densely labeled ADL benchmarks TSU &
Charades, and further generalizes to long-form video summarization, setting new state-of-the-art
results on TVSum & SumMe.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/temporal-action-detection|Temporal Action Detection]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0603 - MS-Temba - Multi-Scale Temporal Mamba for Understanding Long Untrimmed Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sinha, Arkaprava, Raj, Monish Soundar, Wang, Pu, Helmy, Ahmed, Le, Hieu, Das, Srijan

