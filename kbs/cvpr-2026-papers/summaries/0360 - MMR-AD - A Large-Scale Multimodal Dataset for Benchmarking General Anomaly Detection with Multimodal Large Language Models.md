---
doc_type: short
full_text: sources/0360 - MMR-AD - A Large-Scale Multimodal Dataset for Benchmarking General Anomaly Detection with Multimodal Large Language Models.md
---

# 0360. MMR-AD: A Large-Scale Multimodal Dataset for Benchmarking General Anomaly Detection with Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MMR-AD: A Large-Scale Multimodal Dataset for Benchmarking General Anomaly Detection with Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_MMR-AD_A_Large-Scale_Multimodal_Dataset_for_Benchmarking_General_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_MMR-AD_A_Large-Scale_Multimodal_Dataset_for_Benchmarking_General_Anomaly_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

In the progress of industrial anomaly detection, general anomaly detection (GAD) is an emerging
trend and also the ultimate goal. Unlike the conventional single- and multi-class AD, general AD
aims to train a general AD model that can directly detect anomalies in diverse novel classes without
any retraining or fine-tuning on the target data. Recently, Multimodal Large Language Models (MLLMs)
have shown great promise in achieving general anomaly detection due to their revolutionary visual
understanding and language reasoning capabilities. However, MLLM's general AD ability remains
underexplored due to: (1) MLLMs are pretrained on amounts of data sourced from the Web, these data
still have significant gaps with the data in AD scenarios. Moreover, the image-text pairs during
pretraining are also not specifically for AD tasks. (2) The current mainstream AD datasets are
image-based and not yet suitable for post-training MLLMs. To facilitate MLLM-based general AD
research, we present MMR-AD, which is a comprehensive benchmark for both training and evaluating
MLLM-based AD models. With MMR-AD, we reveal that the AD performance of current SOTA generalist
MLLMs still falls far behind the industrial requirements. Based on MMR-AD, we also propose a
baseline model, Anomaly-R1, which is a reasoning-based AD model that learns from the CoT data in
MMR-AD and is further enhanced by reinforcement learning. Extensive experiments show that our
Anomaly-R1 achieves remarkable improvements over generalist MLLMs in both anomaly detection and
localization.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/0360 - MMR-AD - A Large-Scale Multimodal Dataset for Benchmarking General Anomaly Detection with Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yao, Xincheng, Qian, Zefeng, Shi, Chao, Song, Jiayang, Zhang, Chongyang

