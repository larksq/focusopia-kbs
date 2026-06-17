---
doc_type: short
full_text: sources/0382 - QUANTIPHY - A Quantitative Benchmark Evaluating Physical Reasoning Abilities of Vision-Language Models.md
---

# 0382. QUANTIPHY: A Quantitative Benchmark Evaluating Physical Reasoning Abilities of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** QUANTIPHY: A Quantitative Benchmark Evaluating Physical Reasoning Abilities of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Puyin_QUANTIPHY_A_Quantitative_Benchmark_Evaluating_Physical_Reasoning_Abilities_of_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Puyin_QUANTIPHY_A_Quantitative_Benchmark_Evaluating_Physical_Reasoning_Abilities_of_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding the physical world is essential for generalist AI agents. However, it remains unclear
whether state-of-the-art vision perception models (e.g., large VLMs) can perform quantitative
physical reasoning tasks. Existing evaluations are predominantly VQA-based and qualitative, offering
limited insight into whether these models can infer the kinematic quantities of moving objects from
videos. To address this, we present QuantiPhy, the first benchmark designed to quantitatively
measure a VLM's physical reasoning ability. Comprising more than 3.3K video-text instances with
numerical ground truth, QuantiPhy evaluates a VLM's performance on estimating an object's size,
velocity, and acceleration at a given timestamp, using one of these properties as an input prior.
The benchmark standardizes prompts and scoring to assess numerical accuracy, enabling fair
comparisons across models. Our experiments on state-of-the-art VLMs reveal a consistent gap between
their qualitative plausibility and actual numerical correctness. We further provide an in-depth
analysis of key factors like background noise, counterfactual priors, and strategic prompting and
find that state-of-the-art VLMs lean heavily on pre-trained world knowledge rather than faithfully
using the provided visual and textual inputs when reasoning about objects' kinematic properties.
QuantiPhy offers the first rigorous, scalable testbed to move VLMs beyond mere verbal plausibility
toward a numerically grounded physical understanding.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0382 - QUANTIPHY - A Quantitative Benchmark Evaluating Physical Reasoning Abilities of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Puyin, Li, Xiang, Tiange, Mao, Ella, Wei, Shirley, Chen, Xinye, Masood, Adnan, Fei-Fei, Li, Adeli, Ehsan

