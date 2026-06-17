---
doc_type: source
venue: CVPR 2026
paper_index: 526
---

# 0526. LiveGesture: Streamable Co-Speech Gesture Generation Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Saleem_LiveGesture_Streamable_Co-Speech_Gesture_Generation_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Saleem_LiveGesture_Streamable_Co-Speech_Gesture_Generation_Model_CVPR_2026_paper.pdf
- Authors: Saleem, Muhammad Usama, Patel, Mayur Jagdishbhai, Pinyoanuntapong, Ekkasit, Qin, Zhongxing, Yang, Li, Xue, Hongfei, Helmy, Ahmed, Chen, Chen, Wang, Pu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0526 - LiveGesture - Streamable Co-Speech Gesture Generation Model]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We propose LiveGesture, the first fully streamable, speech-driven full-body gesture generation
framework that operates with zero look-ahead and supports arbitrary sequence length. Unlike existing
co-speech gesture methods--which are designed for offline generation and either treat body regions
independently or entangle all joints within a single model--LiveGesture is built from the ground up
for causal, region-coordinated motion generation. LiveGesture consists of two main modules: the
Streamable Vector-Quantized Motion Tokenizer (SVQ) and the Hierarchical Autoregressive Transformer
(HAR). The SVQ tokenizer converts the motion sequence of each body region into causal, discrete
motion tokens, enabling real-time, streamable token decoding. On top of SVQ, HAR employs
region-eXpert autoregressive (xAR) transformers to model expressive, fine-grained motion dynamics
for each body region. A causal spatio-temporal fusion module (xAR-Fusion) then captures and
integrates correlated motion dynamics across regions. Both xAR and xAR-Fusion are conditioned on
live, continuously arriving audio signals encoded by a streamable causal audio encoder. To enhance
robustness under streaming noise and prediction errors, we introduce autoregressive masking
training, which leverages uncertainty-guided token masking and random region masking to expose the
model to imperfect, partially erroneous histories during training. Experiments on the BEAT2 dataset
demonstrate that LiveGesture produces coherent, diverse, and beat-synchronous full-body gestures in
real time, matching or surpassing state-of-the-art offline methods under true zero-look-ahead
conditions.

