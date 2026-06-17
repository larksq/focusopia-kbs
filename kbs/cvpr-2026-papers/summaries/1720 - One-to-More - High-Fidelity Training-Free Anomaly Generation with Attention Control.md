---
doc_type: short
full_text: sources/1720 - One-to-More - High-Fidelity Training-Free Anomaly Generation with Attention Control.md
---

# 1720. One-to-More: High-Fidelity Training-Free Anomaly Generation with Attention Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** One-to-More: High-Fidelity Training-Free Anomaly Generation with Attention Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rao_One-to-More_High-Fidelity_Training-Free_Anomaly_Generation_with_Attention_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rao_One-to-More_High-Fidelity_Training-Free_Anomaly_Generation_with_Attention_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

Industrial anomaly detection (AD) is characterized by an abundance of normal images but a scarcity
of anomalous ones. Although numerous few-shot anomaly synthesis methods have been proposed to
augment anomalous data for downstream AD tasks, most existing approaches require time-consuming
training and struggle to learn distributions that are faithful to real anomalies, thereby
restricting the efficacy of AD models trained on such data. To address these limitations, we propose
a training-free few-shot anomaly generation method, namely O2MAG, which leverages the self-attention
in One reference anomalous image to synthesize More realistic anomalies, supporting effective
downstream anomaly detection. Specifically, O2MAG manipulates three parallel diffusion processes via
self-attention grafting and incorporates the anomaly mask to mitigate foreground-background query
confusion, synthesizing text-guided anomalies that closely adhere to real anomalous distributions.
To bridge the semantic gap between the encoded anomaly text prompts and the true anomaly semantics,
Anomaly-Guided Optimization is further introduced to align the synthesis process with the target
anomalous distribution, steering the generation toward realistic and text-consistent anomalies.
Moreover, to mitigate faint anomaly synthesis inside anomaly masks, Dual-Attention Enhancement is
adopted during generation to reinforce both self- and cross-attention on masked regions. Extensive
experiments validate the effectiveness of \method, demonstrating its superior performance over prior
state-of-the-art methods on downstream AD tasks.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/1720 - One-to-More - High-Fidelity Training-Free Anomaly Generation with Attention Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rao, Haoxiang, Wang, Zhao, Si, Chenyang, Lyu, Yan, Duan, Yuanyi, Zhao, Fang, Shan, Caifeng

