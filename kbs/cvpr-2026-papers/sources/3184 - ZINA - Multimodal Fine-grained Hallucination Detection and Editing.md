---
doc_type: source
venue: CVPR 2026
paper_index: 3184
---

# 3184. ZINA: Multimodal Fine-grained Hallucination Detection and Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wada_ZINA_Multimodal_Fine-grained_Hallucination_Detection_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wada_ZINA_Multimodal_Fine-grained_Hallucination_Detection_and_Editing_CVPR_2026_paper.pdf
- Authors: Wada, Yuiga, Matsuda, Kazuki, Sugiura, Komei, Neubig, Graham
- Local PDF: not downloaded

## Linked summary

- [[summaries/3184 - ZINA - Multimodal Fine-grained Hallucination Detection and Editing]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/hallucination-detection|Hallucination Detection]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Multimodal Large Language Models (MLLMs) often generate hallucinations, where the output deviates
from the visual content. Given that these hallucinations can take diverse forms, detecting
hallucinations at a fine-grained level is essential for comprehensive evaluation and analysis. To
this end, we propose a novel task of multimodal fine-grained hallucination detection and editing for
MLLMs. Moreover, we propose ZINA, a novel method that identifies hallucinated spans at a
fine-grained level, classifies their error types into six categories, and suggests appropriate
refinements. To train and evaluate models for this task, we constructed VisionHall, a dataset
comprising 6.9k outputs from twelve MLLMs manually annotated by 211 annotators, and 20k synthetic
samples generated using a graph-based method that captures dependencies among error types. We
demonstrated that ZINA outperformed existing methods, including GPT-4o and Llama-3.2, in both
detection and editing tasks.

