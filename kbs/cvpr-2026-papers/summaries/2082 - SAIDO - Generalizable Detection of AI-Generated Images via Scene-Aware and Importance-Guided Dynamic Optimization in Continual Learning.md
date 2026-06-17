---
doc_type: short
full_text: sources/2082 - SAIDO - Generalizable Detection of AI-Generated Images via Scene-Aware and Importance-Guided Dynamic Optimization in Continual Learning.md
---

# 2082. SAIDO: Generalizable Detection of AI-Generated Images via Scene-Aware and Importance-Guided Dynamic Optimization in Continual Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAIDO: Generalizable Detection of AI-Generated Images via Scene-Aware and Importance-Guided Dynamic Optimization in Continual Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SAIDO_Generalizable_Detection_of_AI-Generated_Images_via_Scene-Aware_and_Importance-Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_SAIDO_Generalizable_Detection_of_AI-Generated_Images_via_Scene-Aware_and_Importance-Guided_CVPR_2026_paper.pdf

## Abstract-backed summary

The widespread misuse of image generation technologies has raised security concerns, driving the
development of AI-generated image detection methods. However, generalization has become a key
challenge and open problem: existing approaches struggle to adapt to emerging generative methods and
content types in real-world scenarios. To address this issue, we propose a Scene-Aware and
Importance-Guided Dynamic Optimization detection framework with continual learning (SAIDO).
Specifically, we design Scene-Awareness-Based Expert Module (SAEM) that dynamically identifies and
incorporates new scenes using VLLMs. For each scene, independent expert modules are dynamically
allocated, enabling the framework to capture scene-specific forgery features better and enhance
cross-scene generalization. To achieve an effective balance between model plasticity and stability
when learning from multiple image generative methods, we introduce Importance-Guided Dynamic
Optimization Mechanism (IDOM), which optimizes each neuron through an importance-guided gradient
projection strategy, thereby achieving an effective balance between model plasticity and stability.
Extensive experiments on continual learning tasks demonstrate that our method outperforms the
current SOTA method in both stability and plasticity, achieving 44.22% and 40.57% relative
reductions in average detection error rate and forgetting rate, respectively. On open-world
datasets, it improves the average detection accuracy by 9.47% compared to the current SOTA method.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]

## Source note

- [[sources/2082 - SAIDO - Generalizable Detection of AI-Generated Images via Scene-Aware and Importance-Guided Dynamic Optimization in Continual Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Yongkang, Cheng, Yu, Zhang, Yushuo, Xie, Yuan, Yin, Zhaoxia

