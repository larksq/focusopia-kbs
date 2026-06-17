---
doc_type: short
full_text: sources/1908 - SemVideo - Reconstructs What You Watch from Brain Activity via Hierarchical Semantic Guidance.md
---

# 1908. SemVideo: Reconstructs What You Watch from Brain Activity via Hierarchical Semantic Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** SemVideo: Reconstructs What You Watch from Brain Activity via Hierarchical Semantic Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SemVideo_Reconstructs_What_You_Watch_from_Brain_Activity_via_Hierarchical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SemVideo_Reconstructs_What_You_Watch_from_Brain_Activity_via_Hierarchical_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing dynamic visual experiences from brain activity provides a compelling avenue for
exploring the neural mechanisms of human visual perception. While recent progress in fMRI-based
image reconstruction has been notable, extending this success to video reconstruction remains a
significant challenge. Current fMRI-to-video reconstruction approaches consistently encounter two
major shortcomings: (i) inconsistent visual representations of salient objects across frames,
leading to appearance mismatches; (ii) poor temporal coherence, resulting in motion misalignment or
abrupt frame transitions.To address these limitations, we introduce SemVideo, a novel fMRI-to-video
reconstruction framework guided by hierarchical semantic information. At the core of SemVideo is
SemMiner, a hierarchical guidance module that constructs three levels of semantic cues from the
original video stimulus: static anchor descriptions, motion-oriented narratives, and holistic
summaries. Leveraging this semantic guidance, SemVideo comprises three key components: a Semantic
Alignment Decoder that aligns fMRI signals with CLIP-style embeddings derived from SemMiner, a
Motion Adaptation Decoder that reconstructs dynamic motion patterns using a novel tripartite
attention fusion architecture, and a Conditional Video Render that leverages hierarchical semantic
guidance for video reconstruction. Experiments conducted on the CC2017 and HCP datasets demonstrate
that SemVideo achieves superior performance in both semantic alignment and temporal consistency,
setting a new state-of-the-art in fMRI-to-video reconstruction.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1908 - SemVideo - Reconstructs What You Watch from Brain Activity via Hierarchical Semantic Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Minghan, Yang, Lan, Li, Ke, Zhang, Honggang, Pang, Kaiyue, Song, Yi-Zhe

