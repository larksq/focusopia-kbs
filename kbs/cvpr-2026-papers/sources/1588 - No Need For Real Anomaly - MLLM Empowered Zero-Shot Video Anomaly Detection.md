---
doc_type: source
venue: CVPR 2026
paper_index: 1588
---

# 1588. No Need For Real Anomaly: MLLM Empowered Zero-Shot Video Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_No_Need_For_Real_Anomaly_MLLM_Empowered_Zero-Shot_Video_Anomaly_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_No_Need_For_Real_Anomaly_MLLM_Empowered_Zero-Shot_Video_Anomaly_CVPR_2026_paper.pdf
- Authors: Dai, Zunkai, Li, Ke, Liu, Jiajia, Yang, Jie, Qiao, Yuanyuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1588 - No Need For Real Anomaly - MLLM Empowered Zero-Shot Video Anomaly Detection]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

The collection and detection of video anomaly data has long been a challenging problem due to its
rare occurrence and spatio-temporal scarcity. Existing video anomaly detection (VAD) methods under
perform in open-world scenarios. Key contributing factors include limited dataset diversity, and
inadequate understanding of context-dependent anomalous semantics. To address these issues, i) we
propose LAVIDA, an end-to-end zero-shot video anomaly detection framework. ii) LAVIDA employs an
Anomaly Exposure Sampler that transforms segmented objects into pseudo-anomalies to enhance model
adaptability to unseen anomaly categories. It further integrates a Multimodal Large Language Model
(MLLM) to bolster semantic comprehension capabilities. Additionally, iii) we design a token
compression approach based on reverse attention to handle the spatio-temporal scarcity of anomalous
patterns and decrease computational cost. The training process is conducted solely on pseudo
anomalies without any VAD data. Evaluations across four benchmark VAD datasets demonstrate that
LAVIDA achieves SOTA performance in both frame-level and pixel-level anomaly detection under the
zero-shot setting. Our code is available in https://github.com/VitaminCreed/LAVIDA.

