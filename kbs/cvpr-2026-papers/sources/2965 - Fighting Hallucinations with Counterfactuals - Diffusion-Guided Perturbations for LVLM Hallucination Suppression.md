---
doc_type: source
venue: CVPR 2026
paper_index: 2965
---

# 2965. Fighting Hallucinations with Counterfactuals: Diffusion-Guided Perturbations for LVLM Hallucination Suppression

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dastmalchi_Fighting_Hallucinations_with_Counterfactuals_Diffusion-Guided_Perturbations_for_LVLM_Hallucination_Suppression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dastmalchi_Fighting_Hallucinations_with_Counterfactuals_Diffusion-Guided_Perturbations_for_LVLM_Hallucination_Suppression_CVPR_2026_paper.pdf
- Authors: Dastmalchi, Hamidreza, An, Aijun, Cheraghian, Ali, Barzamini, Hamed
- Local PDF: not downloaded

## Linked summary

- [[summaries/2965 - Fighting Hallucinations with Counterfactuals - Diffusion-Guided Perturbations for LVLM Hallucination Suppression]]

## Concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

While large vision-language models (LVLMs) achieve strong performance on multimodal tasks, they
frequently generate hallucinations--unfaithful outputs misaligned with the visual input. To address
this issue, we introduce CIPHER (Counterfactual Image Perturbations for Hallucination Extraction and
Removal), a training-free method that suppresses vision-induced hallucinations via lightweight
feature-level correction. Unlike prior training-free approaches that primarily focus on text-induced
hallucinations, CIPHER explicitly targets hallucinations arising from the visual modality. CIPHER
operates in two phases. In the offline phase, we construct OHC-25K (Object-Hallucinated
Counterfactuals, 25,000 samples), a counterfactual dataset consisting of diffusion-edited images
that intentionally contradict the original ground-truth captions. We pair these edited images with
the unchanged ground-truth captions and process them through an LVLM to extract
hallucination-related representations. Contrasting these representations with those from authentic
(image, caption) pairs reveals structured, systematic shifts spanning a low-rank subspace
characterizing vision-induced hallucination. In the inference phase, CIPHER suppresses
hallucinations by projecting intermediate hidden states away from this subspace. Experiments across
multiple benchmarks show that CIPHER significantly reduces hallucination rates while preserving task
performance, demonstrating the effectiveness of counterfactual visual perturbations for improving
LVLM faithfulness.

