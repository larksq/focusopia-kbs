---
doc_type: short
full_text: sources/0610 - Describe Anything Anywhere At Any Moment.md
---

# 0610. Describe Anything Anywhere At Any Moment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Describe Anything Anywhere At Any Moment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gorlo_Describe_Anything_Anywhere_At_Any_Moment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gorlo_Describe_Anything_Anywhere_At_Any_Moment_CVPR_2026_paper.pdf

## Abstract-backed summary

Computer vision and robotics applications ranging from augmented reality to robot autonomy in
large-scale environments require spatio-temporal memory frameworks that capture both geometric
structure for accurate language-grounding and semantic detail. Existing methods face a tradeoff,
where producing rich open-vocabulary descriptions comes at the expense of real-time performance when
these descriptions have to be grounded in 3D. To address these challenges, we propose Describe
Anything, Anywhere, at Any Moment (DAAAM), a novel spatio-temporal memory framework for large-scale
and real-time 4D scene understanding. DAAAM introduces a novel optimization-based frontend to infer
detailed semantic descriptions from localized captioning models, such as the Describe Anything Model
(DAM), using batch processing to speed up inference by an order of magnitude for online deployment.
It leverages such semantic understanding to build a hierarchical 4D scene graph (SG), which acts as
an effective globally spatially and temporally consistent memory representation. DAAAM constructs 4D
SGs with detailed, geometrically grounded descriptions while maintaining real-time performance. We
show that DAAAM's 4D SG interfaces well with a tool-calling agent for inference and reasoning. We
thoroughly evaluate DAAAM in the complex task of spatio-temporal question answering (SQA) on the
NaVQA benchmark and show its generalization capabilities for sequential task grounding on the SG3D
benchmark. We further curate an extended OC-NaVQA benchmark for large-scale and long-time
evaluations. DAAAM achieves state-of-the-art results in both tasks, improving OC-NaVQA question
accuracy by 53.6%, reducing position errors by 21.9% and temporal errors by 21.6%, and improving
SG3D task grounding accuracy by 27.8% over the most competitive baselines. We release our data and
code open-source.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-3d-scene-understanding|Open-Vocabulary 3D Scene Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0610 - Describe Anything Anywhere At Any Moment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gorlo, Nicolas, Schmid, Lukas, Carlone, Luca

