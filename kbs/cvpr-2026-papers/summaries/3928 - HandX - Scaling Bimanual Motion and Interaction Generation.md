---
doc_type: short
full_text: sources/3928 - HandX - Scaling Bimanual Motion and Interaction Generation.md
---

# 3928. HandX: Scaling Bimanual Motion and Interaction Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** HandX: Scaling Bimanual Motion and Interaction Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_HandX_Scaling_Bimanual_Motion_and_Interaction_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_HandX_Scaling_Bimanual_Motion_and_Interaction_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesizing human motion has advanced rapidly, yet realistic hand motion and bimanual interaction
remain underexplored. Whole-body models often miss the fine-grained cues that drive dexterous
behavior, finger articulation, contact timing, and inter-hand coordination, and existing resources
lack high-fidelity bimanual sequences that capture nuanced finger dynamics and collaboration. To
fill this gap, we present HandX, a unified foundation spanning data, annotation, and evaluation. We
consolidate and filter existing datasets for quality, and collect a new motion-capture dataset
targeting underrepresented bimanual interactions with detailed finger dynamics. For scalable
annotation, we introduce a decoupled paradigm that extracts representative motion features, e.g.,
contact events and finger flexion, and then leverages reasoning from large language models to
produce fine-grained, semantically rich descriptions aligned with these features. Building on the
resulting data and annotations, we benchmark diffusion and autoregressive models with versatile
conditioning modes. Experiments demonstrate high-quality dexterous motion generation, supported by
our newly proposed hand-focused metrics. We further observe clear scaling trends: larger models
trained on larger, higher-quality datasets produce more semantically coherent bimanual motion. Our
dataset is released to support future research.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3928 - HandX - Scaling Bimanual Motion and Interaction Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zimu, Zhang, Yucheng, Xu, Xiyan, Wang, Ziyin, Xu, Sirui, Zhou, Kai, Zhou, Bing, Guo, Chuan, Wang, Jian, Wang, Yu-Xiong, Gui, Liang-Yan

