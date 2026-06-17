---
doc_type: short
full_text: sources/3075 - HERBench - A Benchmark for Multi-Evidence Integration in Video Question Answering.md
---

# 3075. HERBench: A Benchmark for Multi-Evidence Integration in Video Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** HERBench: A Benchmark for Multi-Evidence Integration in Video Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ami_HERBench_A_Benchmark_for_Multi-Evidence_Integration_in_Video_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ami_HERBench_A_Benchmark_for_Multi-Evidence_Integration_in_Video_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (Video-LLMs) are improving rapidly, yet current Video Question Answering
(VideoQA) benchmarks often admit single-cue shortcuts, under-testing reasoning that must integrate
evidence across time. We introduce HERBench, a benchmark designed to make multi-evidence integration
unavoidable: each question requires at least three non-overlapping cues drawn from distinct video
segments. HERBench contains 26,806 five-way multiple-choice questions across 12 compositional tasks.
To make evidential demand measurable, we introduce the Minimum Required Frame-Set (MRFS), the
smallest number of frames a model must fuse to answer correctly, and show that HERBench imposes
higher evidential demand than prior benchmarks. Evaluating 13 state-of-the-art Video-LLMs yields
only 31-42% accuracy, only modestly above the 20% random-guess baseline. We disentangle this failure
into two critical bottlenecks: (1) a retrieval deficit, where frame selectors overlook key evidence,
and (2) a fusion deficit, where models fail to integrate information even when all necessary
evidence is provided. HERBench thus provides a principled benchmark for studying robust
multi-evidence video understanding.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3075 - HERBench - A Benchmark for Multi-Evidence Integration in Video Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ben Ami, Dan, Serussi, Gabriele, Cohen, Kobi, Baskin, Chaim

