---
doc_type: short
full_text: sources/2887 - HandVQA - Diagnosing and Improving Fine-Grained Spatial Reasoning about Hands in Vision-Language Models.md
---

# 2887. HandVQA: Diagnosing and Improving Fine-Grained Spatial Reasoning about Hands in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** HandVQA: Diagnosing and Improving Fine-Grained Spatial Reasoning about Hands in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sayem_HandVQA_Diagnosing_and_Improving_Fine-Grained_Spatial_Reasoning_about_Hands_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sayem_HandVQA_Diagnosing_and_Improving_Fine-Grained_Spatial_Reasoning_about_Hands_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding the fine-grained articulation of human hands is critical in high-stakes settings such
as robot-assisted surgery, chip manufacturing, and AR/VR-based human-AI interaction. Despite
achieving near-human performance on general vision-language benchmarks, current vision-language
models (VLMs) struggle with fine-grained spatial reasoning, especially in interpreting complex,
articulated hand poses. We introduce HandVQA, a large-scale diagnostic benchmark designed to
evaluate VLMs' understanding of detailed hand anatomy through visual question answering. Built upon
high-quality 3D hand datasets (FreiHAND, InterHand2.6M, FPHA), our benchmark includes over 1.6M
controlled multiple-choice questions that probe spatial relationships between hand joints, such as
angles, distances, and relative positions. We evaluate several state-of-the-art VLMs (LLaVA,
DeepSeek and Qwen-VL) in both base and fine-tuned settings, using lightweight fine-tuning via LoRA.
Our findings reveal systematic limitations in current models, including hallucinated finger parts,
incorrect geometric interpretations, and poor generalization. HandVQA not only exposes these
critical reasoning gaps but provides a validated path to improvement. We demonstrate that the
3D-grounded spatial knowledge learned from our benchmark transfers in a zero-shot setting,
significantly improving accuracy of model on novel downstream tasks like hand gesture recognition
(+10.33%) and hand-object interaction (+2.63%).

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2887 - HandVQA - Diagnosing and Improving Fine-Grained Spatial Reasoning about Hands in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sayem, MD Khalequzzaman Chowdhury, Chowdhury, Mubarrat Tajoar, Tiruneh, Yihalem Yimolal, Khan, Muneeb A., Ali, Muhammad Salman, Bhattarai, Binod, Baek, Seungryul

