---
doc_type: source
venue: CVPR 2026
paper_index: 3609
---

# 3609. FPS-Bench: A Benchmark for High Frame-Rate Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choudhury_FPS-Bench_A_Benchmark_for_High_Frame-Rate_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choudhury_FPS-Bench_A_Benchmark_for_High_Frame-Rate_Video_Understanding_CVPR_2026_paper.pdf
- Authors: Choudhury, Rohan, Dandurand, Jean-Sebastien, Qiu, Kai, Bhat, Kshitij Madhav, Sharma, Kartik, Dahiya, Liza, Zhao, Yizhou, Kundu, Souraja, Lin, Chun-Hsien, Kitani, Kris M., Jeni, László A.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3609 - FPS-Bench - A Benchmark for High Frame-Rate Video Understanding]]

## Concepts

- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Modern video-language models are typically trained on videos downsampled to low frames-per-second
(FPS), and the most commonly used evaluation benchmarks are designed for low-FPS input as well. To
address this shortcoming, we present FPS-Bench, a large video question-answering benchmark designed
to evaluate VLMs' capabilities to understand video at high-frame rates. We introduce a new metric,
the minimum frames-per-second (minFPS), which measures the minimum frame-rate required to solve a
given question. While existing benchmarks require <1 minFPS, we rigorously curate more than 1000
questions from a diverse source of videos and manually verify minFPS for each example, leading to a
benchmark that requires watching videos at on average 7 FPS to solve. Our evaluation of several
state-of-the-art VLMs shows that they are severely lacking, achieving QA accuracy of 30% in the
FPS-Bench multiple-choice task, while humans achieve 72% accuracy.

