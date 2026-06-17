---
doc_type: source
venue: CVPR 2026
paper_index: 3290
---

# 3290. CURE: Curriculum-guided Multi-task Training for Reliable Anatomy Grounded Report Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Messina_CURE_Curriculum-guided_Multi-task_Training_for_Reliable_Anatomy_Grounded_Report_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Messina_CURE_Curriculum-guided_Multi-task_Training_for_Reliable_Anatomy_Grounded_Report_Generation_CVPR_2026_paper.pdf
- Authors: Messina, Pablo, Villa, Andrés, Alcazar, Juan Leon, Sanchez, Karen, Hinojosa, Carlos, Parra, Denis, Soto, Alvaro, Ghanem, Bernard
- Local PDF: not downloaded

## Linked summary

- [[summaries/3290 - CURE - Curriculum-guided Multi-task Training for Reliable Anatomy Grounded Report Generation]]

## Concepts

- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Medical vision-language models can automate the generation of radiology reports but struggle with
accurate visual grounding and factual consistency. Existing models often misalign textual findings
with visual evidence, leading to unreliable or weakly grounded predictions. We present "CURE", an
error-aware curriculum learning framework that improves grounding and report quality without any
additional data. CURE tunes a multimodal instructional model on phrase grounding, grounded report
generation, and anatomy-grounded report generation using public datasets. The method dynamically
adjusts sampling based on model performance emphasizing on harder samples to improve spatial and
textual alignment. CURE improves grounding accuracy by +0.35 IoU, boosts report quality by +0.192
CXRFEScore, and reduces hallucinations by 18.6%. CURE is a data-efficient framework that enhances
both grounding accuracy and report reliability.

