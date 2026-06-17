---
doc_type: short
full_text: sources/1201 - FlowFixer - Towards Detail-Preserving Subject-Driven Generation.md
---

# 1201. FlowFixer: Towards Detail-Preserving Subject-Driven Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowFixer: Towards Detail-Preserving Subject-Driven Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jun_FlowFixer_Towards_Detail-Preserving_Subject-Driven_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jun_FlowFixer_Towards_Detail-Preserving_Subject-Driven_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present FlowFixer, a refinement framework for subject-driven generation (SDG) that restores fine
details lost during generation caused by changes in scale and perspective of a subject. FlowFixer
proposes direct image-to-image translation from visual references, avoiding ambiguities in language
prompts. To enable image-to-image training, we introduce a one-step denoising scheme to generate
self-supervised training data, which automatically removes high-frequency details while preserving
global structure, effectively simulating real-world SDG errors. We further propose a keypoint
matching-based metric to properly assess fidelity in details beyond semantic similarities usually
measured by CLIP or DINO. Experimental results demonstrate that FlowFixer outperforms
state-of-the-art SDG methods in both qualitative and quantitative evaluations, setting a new
benchmark for high-fidelity subject-driven generation.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1201 - FlowFixer - Towards Detail-Preserving Subject-Driven Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jun, Jinyoung, Jang, Won-Dong, Ouyang, Wenbin, Gadde, Raghudeep, Lee, Jungbeom

