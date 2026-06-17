---
doc_type: short
full_text: sources/0715 - Chain-of-Thought Guided Multi-Modal Object Re-Identification.md
---

# 0715. Chain-of-Thought Guided Multi-Modal Object Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chain-of-Thought Guided Multi-Modal Object Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Chain-of-Thought_Guided_Multi-Modal_Object_Re-Identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Chain-of-Thought_Guided_Multi-Modal_Object_Re-Identification_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rise of visual-language models, multi-modal ReID retrieves specific targets by integrating
different spectra and textual descriptions. Existing methods merely adopt descriptive representation
learning for image-text, ignoring the relationships among the intrinsic logical hierarchies of
semantic features. Since Chain-of-Thought (CoT) can provide textual logical context and enhance
semantic perception in large-model reasoning, we propose CoT-ReID, a CoT-guided framework that
injects the Multi-modal Large Language Models (MLLMs) reasoning into multi-modal ReID. Specifically,
we simulate the joint visual-textual logical decision-making of human reasoning, leveraging CoT
textual logical reasoning to guide visual feature learning at the early, late, and decision-making
level: At the early level, we embed the semantic reversion of CoT hierarchical reasoning into visual
features to calibrate bottom-level features and emphasize visual hierarchical reasoning. Next, we
take CoT hierarchical reasoning text as an anchor condition to constrain the consistency of visual
cross-modal semantics. Finally, through the hierarchical reasoning process of CoT, we embed
logically reasoned text attribute features into multi-modal decision-making, providing logical
support for selecting discriminative identity features. By constructing CoT textual benchmarks and
our proposed modules, our framework generates more robust multi-modal features in complex scenarios.
Comprehensive experiments on four datasets (RGBNT100, MSVR310, WMVeID863, RGBNT201) demonstrate that
our method outperforms existing approaches. Code will be released upon acceptance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Source note

- [[sources/0715 - Chain-of-Thought Guided Multi-Modal Object Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Ya, Li, Shihao, Liu, Zhaojun, Zheng, Aihua, Li, Chenglong, Tang, Jin

