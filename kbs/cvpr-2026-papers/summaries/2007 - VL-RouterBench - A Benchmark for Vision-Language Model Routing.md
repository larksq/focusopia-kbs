---
doc_type: short
full_text: sources/2007 - VL-RouterBench - A Benchmark for Vision-Language Model Routing.md
---

# 2007. VL-RouterBench: A Benchmark for Vision-Language Model Routing

**Source type:** CVPR 2026 accepted paper
**Paper title:** VL-RouterBench: A Benchmark for Vision-Language Model Routing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_VL-RouterBench_A_Benchmark_for_Vision-Language_Model_Routing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_VL-RouterBench_A_Benchmark_for_Vision-Language_Model_Routing_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-model routing has evolved from an engineering technique into essential infrastructure, yet
existing work lacks a systematic, reproducible benchmark for evaluating vision-language models
(VLMs). We present VL-RouterBench to assess the overall capability of VLM routing systems
systematically. The benchmark is grounded in raw inference and scoring logs from VLMs and constructs
quality and cost matrices over sample-model pairs. In scale, VL-RouterBench covers 14 datasets
across 3 task groups, totaling 30,540 samples, and includes 15 open-source models and 2 API models,
yielding 519,180 sample-model pairs and a total input-output token volume of 34,494,977. The
evaluation protocol jointly measures average accuracy, average cost, and throughput, and builds a
ranking score from the harmonic mean of normalized cost and accuracy to enable comparison across
router configurations and cost budgets. On this benchmark, we evaluate 10 routing methods and
baselines and observe a significant routability gain, while the best current routers still show a
clear gap to the ideal Oracle, indicating considerable room for improvement in router architecture
through finer visual cues and modeling of textual structure. We open-source the complete data
construction and evaluation toolchain to promote comparability, reproducibility, and practical
deployment in multimodal routing research.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2007 - VL-RouterBench - A Benchmark for Vision-Language Model Routing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zhehao, Lin, Baijiong, Zhang, Jingyuan, Wang, Jingying, Liu, Yuhang, Lu, Ning, Li, Tao, Huang, Xiaolin

