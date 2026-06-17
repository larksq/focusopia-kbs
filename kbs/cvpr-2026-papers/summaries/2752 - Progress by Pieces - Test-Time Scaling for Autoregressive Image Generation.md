---
doc_type: short
full_text: sources/2752 - Progress by Pieces - Test-Time Scaling for Autoregressive Image Generation.md
---

# 2752. Progress by Pieces: Test-Time Scaling for Autoregressive Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progress by Pieces: Test-Time Scaling for Autoregressive Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Progress_by_Pieces_Test-Time_Scaling_for_Autoregressive_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Progress_by_Pieces_Test-Time_Scaling_for_Autoregressive_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent visual autoregressive (AR) models have shown promising capabilities in text-to-image
generation, operating in a manner similar to large language models. While test-time computation
scaling yields higher-quality outputs on challenging natural language tasks, its adaptation to
visual AR models remains unexplored and poses unique challenges. Naively applying test-time scaling
strategies such as Best-of-N can be suboptimal: they consume full-length computation on erroneous
generation trajectories, while the raster-scan decoding scheme lacks a blueprint of the entire
canvas, limiting scaling benefits as only a few prompt-aligned candidates are generated. To address
these, we introduce GridAR, a test-time scaling framework designed to elicit the best possible
results from visual AR models. GridAR employs a grid-partitioned progressive generation scheme in
which multiple partial candidates for the same position are generated within a canvas, infeasible
ones are pruned early, and viable ones are fixed as anchors to guide subsequent decoding. Coupled
with this, we present a layout-specified prompt reformulation strategy that inspects partial views
to infer a feasible layout for satisfying the prompt. The reformulated prompt guides subsequent
image generation to mitigate the blueprint deficiency. GridAR achieves higher-quality results under
limited test-time scaling: with N=4, it even outperforms Best-of-N (N=8) by 14.4% on T2I-CompBench++
while reducing cost by 25.6%. It also generalizes to autoregressive image editing, showing a 14.5%
gain in semantic preservation on PIE-Bench over larger-N baselines.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2752 - Progress by Pieces - Test-Time Scaling for Autoregressive Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Joonhyung, Jang, Hyeongwon, Kim, Joowon, Yang, Eunho

