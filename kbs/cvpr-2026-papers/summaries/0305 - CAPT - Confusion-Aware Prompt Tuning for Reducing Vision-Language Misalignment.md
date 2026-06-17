---
doc_type: short
full_text: sources/0305 - CAPT - Confusion-Aware Prompt Tuning for Reducing Vision-Language Misalignment.md
---

# 0305. CAPT: Confusion-Aware Prompt Tuning for Reducing Vision-Language Misalignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** CAPT: Confusion-Aware Prompt Tuning for Reducing Vision-Language Misalignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_CAPT_Confusion-Aware_Prompt_Tuning_for_Reducing_Vision-Language_Misalignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_CAPT_Confusion-Aware_Prompt_Tuning_for_Reducing_Vision-Language_Misalignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models like CLIP have achieved remarkable progress in cross-modal representation
learning, yet suffer from systematic misclassifications among visually and semantically similar
categories. We observe that such confusion patterns are not random but persistently occur between
specific category pairs, revealing the model's intrinsic bias and limited fine-grained
discriminative ability. To address this, we propose CAPT, a Confusion-Aware Prompt Tuning framework
that enables models to learn from their own misalignment. Specifically, we construct a Confusion
Bank to explicitly model stable confusion relationships across categories and misclassified samples.
On this basis, we introduce a Semantic Confusion Miner (SEM) to capture global inter-class confusion
through semantic difference and commonality prompts, and a Sample Confusion Miner (SAM) to retrieve
representative misclassified instances from the bank and capture sample-level cues through a
Diff-Manner Adapter that integrates global and local contexts. To further unify confusion
information across different granularities, a Multi-Granularity Difference Expert (MGDE) module is
designed to jointly leverage semantic- and sample-level experts for more robust confusion-aware
reasoning. Extensive experiments on 11 benchmark datasets demonstrate that our method significantly
reduces confusion-induced errors while enhancing the discriminability and generalization of both
base and novel classes, successfully resolving 50.72 percent of confusable sample pairs. Code will
be released at https://github.com/greatest-gourmet/CAPT.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0305 - CAPT - Confusion-Aware Prompt Tuning for Reducing Vision-Language Misalignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Maoyuan, Gao, Yutong, Huang, Xinyang, Sun, Lijuan, Nan, Guoshun, Zhu, Chuang

