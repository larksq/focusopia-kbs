---
doc_type: short
full_text: sources/3943 - Do You See What I Am Pointing At? Gesture-Based Egocentric Video Question Answering.md
---

# 3943. Do You See What I Am Pointing At? Gesture-Based Egocentric Video Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Do You See What I Am Pointing At? Gesture-Based Egocentric Video Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Do_You_See_What_I_Am_Pointing_At_Gesture-Based_Egocentric_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Do_You_See_What_I_Am_Pointing_At_Gesture-Based_Egocentric_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding and answering questions based on a user's pointing gesture is essential for
next-generation egocentric AI assistants. However, current Multimodal Large Language Models (MLLMs)
struggle with such tasks due to the lack of gesture-rich data and their limited ability to infer
fine-grained pointing intent from egocentric video.To address this, we introduce EgoPointVQA, a
dataset and benchmark for gesture-grounded egocentric question answering, comprising 4000 synthetic
and 400 real-world videos across multiple deictic reasoning tasks.Built upon it, we further propose
Hand Intent Tokens (HINT), which encode tokens derived from 3D hand keypoints using an off-the-shelf
reconstruction model and interleaves them with the model input to provide explicit spatial and
temporal context for interpreting pointing intent.We show that our model outperforms others in
different backbones and model sizes.In particular, HINT-14Bachieves 68.1% accuracy, on average over
6 tasks, surpassing the state-of-the-art, InternVL3-14B, by 6.6%.To further facilitate the open
research, we will release the code, model, and dataset.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3943 - Do You See What I Am Pointing At? Gesture-Based Egocentric Video Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Yura, Miles, Roy, Potamias, Rolandos Alexandros, Elezi, Ismail, Deng, Jiankang, Zafeiriou, Stefanos

