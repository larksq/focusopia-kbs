---
doc_type: source
venue: CVPR 2026
paper_index: 3967
---

# 3967. LVLM-Aided Alignment of Task-Specific Vision Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Koebler_LVLM-Aided_Alignment_of_Task-Specific_Vision_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Koebler_LVLM-Aided_Alignment_of_Task-Specific_Vision_Models_CVPR_2026_paper.pdf
- Authors: Koebler, Alexander, Kuhn, Lukas, Thon, Ingo, Buettner, Florian
- Local PDF: not downloaded

## Linked summary

- [[summaries/3967 - LVLM-Aided Alignment of Task-Specific Vision Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

In high-stakes domains, small task-specific vision models are crucial due to their low computational
requirements and the availability of numerous methods to explain their results. However, these
explanations often reveal that the models do not align well with human domain knowledge, relying
instead on spurious correlations. This might result in brittle behavior once deployed in the
real-world. To address this issue, we introduce a novel and efficient method for aligning small
task-specific vision models with human domain knowledge by leveraging the generalization
capabilities of a Large Vision Language Model (LVLM). Our LVLM-Aided Visual Alignment (LVLM-VA)
method provides a bidirectional interface that translates model behavior into natural language and
maps human class-level specifications to image-level critiques, enabling effective interaction
between domain experts and the model. Our method demonstrates substantial improvement in aligning
model behavior with human specifications, as validated on both synthetic and real-world datasets. We
show that it effectively reduces the model's dependence on spurious features and on group-specific
biases, without requiring fine-grained feedback.

