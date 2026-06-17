---
doc_type: short
full_text: sources/3609 - FPS-Bench - A Benchmark for High Frame-Rate Video Understanding.md
---

# 3609. FPS-Bench: A Benchmark for High Frame-Rate Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** FPS-Bench: A Benchmark for High Frame-Rate Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choudhury_FPS-Bench_A_Benchmark_for_High_Frame-Rate_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choudhury_FPS-Bench_A_Benchmark_for_High_Frame-Rate_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3609 - FPS-Bench - A Benchmark for High Frame-Rate Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choudhury, Rohan, Dandurand, Jean-Sebastien, Qiu, Kai, Bhat, Kshitij Madhav, Sharma, Kartik, Dahiya, Liza, Zhao, Yizhou, Kundu, Souraja, Lin, Chun-Hsien, Kitani, Kris M., Jeni, László A.

