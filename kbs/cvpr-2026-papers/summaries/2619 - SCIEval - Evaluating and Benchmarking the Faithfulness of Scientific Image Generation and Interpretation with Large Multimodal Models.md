---
doc_type: short
full_text: sources/2619 - SCIEval - Evaluating and Benchmarking the Faithfulness of Scientific Image Generation and Interpretation with Large Multimodal Models.md
---

# 2619. SCIEval: Evaluating and Benchmarking the Faithfulness of Scientific Image Generation and Interpretation with Large Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SCIEval: Evaluating and Benchmarking the Faithfulness of Scientific Image Generation and Interpretation with Large Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_SCIEval_Evaluating_and_Benchmarking_the_Faithfulness_of_Scientific_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_SCIEval_Evaluating_and_Benchmarking_the_Faithfulness_of_Scientific_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Scientific images often require accurate numerical representations and correct object attributes.
However, current faithfulness metrics are primarily tailored toward photorealistic, real-life
imagery, rendering them ill-suited for scientific image evaluation. To address this gap, we
introduce a novel evaluation model, SCIEval (Scientific Image Evaluation), which aims to capture
faithfulness through three key dimensions: (i) Relevance, measuring overall text-image
correspondence; (ii) Accuracy, examining the technical details of scientific objects; and (iii)
Explainability, which isolates unfaithful elements within the generated content. To address these
dimensions, we curate a specialized dataset of scientific text-image pairs to train three evaluation
modules. For the Relevance and Accuracy modules, we propose a CLIP-based strategy that enhances
scientific image perception through intra- and cross-modal contrastive learning. Concurrently, the
Explainability module is developed by fine-tuning a high-performance Large Multimodal Model (LMM)
using supervised rationale signals. Finally, we present SCIEval-Bench, a human-annotated evaluation
benchmark consisting of 3,000 samples for scientific text-to-image and 3,000 samples for scientific
image captioning. Extensive experiments on SCIEval-Bench demonstrate that our SCIEvalmodel is
significantly more reliable than 24 competing models--including GPT-4o--exhibiting a superior
correlation with human judgments.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-hallucination-mitigation|Multimodal Hallucination Mitigation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2619 - SCIEval - Evaluating and Benchmarking the Faithfulness of Scientific Image Generation and Interpretation with Large Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Guanghui, Zhao, Huan, Zhao, Zhixue, Ma, Tengfei, Wang, Kehan, Eger, Steffen, Jiang, Zhihua

