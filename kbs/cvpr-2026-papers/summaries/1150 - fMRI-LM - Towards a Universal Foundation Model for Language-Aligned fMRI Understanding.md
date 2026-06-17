---
doc_type: short
full_text: sources/1150 - fMRI-LM - Towards a Universal Foundation Model for Language-Aligned fMRI Understanding.md
---

# 1150. fMRI-LM: Towards a Universal Foundation Model for Language-Aligned fMRI Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** fMRI-LM: Towards a Universal Foundation Model for Language-Aligned fMRI Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_fMRI-LM_Towards_a_Universal_Foundation_Model_for_Language-Aligned_fMRI_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_fMRI-LM_Towards_a_Universal_Foundation_Model_for_Language-Aligned_fMRI_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in multimodal large language models (LLMs) have enabled unified reasoning across
images, audio, and video, but extending such capability to brain imaging remains largely unexplored.
Bridging this gap is essential to link neural activity with semantic cognition and to develop
cross-modal brain representations. To this end, we present fMRI-LM, a foundational model that
bridges functional MRI (fMRI) and language through a three-stage framework. In Stage 1, we learn a
neural tokenizer that maps fMRI into discrete tokens embedded in a language-consistent space. In
Stage 2, a pretrained LLM is adapted to jointly model fMRI tokens and text, treating brain activity
as a sequence that can be temporally predicted and linguistically described. To overcome the lack of
natural fMRI-text pairs, we construct a large descriptive corpus that translates diverse
imaging-based features into structured textual descriptors, capturing the low-level organization of
fMRI signals. In Stage 3, we perform multi-task, multi-paradigm instruction tuning to endow fMRI-LM
with high-level semantic understanding, supporting diverse downstream applications. Across various
benchmarks, fMRI-LM achieves strong zero-shot and few-shot performance, and adapts efficiently with
parameter-efficient tuning (LoRA), establishing a scalable pathway toward a language-aligned,
universal model for structural and semantic understanding of fMRI.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1150 - fMRI-LM - Towards a Universal Foundation Model for Language-Aligned fMRI Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Yuxiang, Zhang, Yanteng, Xiao, Xi, Qian, Chengxuan, Wang, Tianyang, Calhoun, Vince D.

