---
doc_type: short
full_text: sources/2071 - Diverse Video Generation with Determinantal Point Process-Guided Policy Optimization.md
---

# 2071. Diverse Video Generation with Determinantal Point Process-Guided Policy Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diverse Video Generation with Determinantal Point Process-Guided Policy Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kazimi_Diverse_Video_Generation_with_Determinantal_Point_Process-Guided_Policy_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kazimi_Diverse_Video_Generation_with_Determinantal_Point_Process-Guided_Policy_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

While recent text-to-video (T2V) diffusion models have achieved impressive quality and prompt
alignment, they often produce low-diversity outputs when sampling multiple videos from a single text
prompt. We tackle this challenge by formulating it as a set-level policy optimization problem, with
the goal of training a policy that can cover the diverse range of plausible outcomes for a given
prompt. To address this, we introduce DPP-GRPO, a novel framework for diverse video generation
generation that combines Determinantal Point Processes (DPPs) and Group Relative Policy Optimization
(GRPO) theories to enforce explicit reward on diverse generations. Our objective turns diversity
into an explicit signal by imposing diminishing returns on redundant samples (via DPP) while
supplies groupwise feedback over candidate sets (via GRPO). Our framework is plug-and-play and
model-agnostic, and encourages diverse generations across visual appearance, camera motions, and
scene structure without sacrificing prompt fidelity or perceptual quality. We implement our method
on WAN and CogVideoX, and show that our method consistently improves video diversity on
state-of-the-art benchmarks such as VBench, VideoScore, and human preference studies. Moreover, we
release our code and a new benchmark dataset of 30,000 diverse prompts to support future research.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2071 - Diverse Video Generation with Determinantal Point Process-Guided Policy Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kazimi, Tahira, Dunlop, Connor, Yanardag, Pinar

