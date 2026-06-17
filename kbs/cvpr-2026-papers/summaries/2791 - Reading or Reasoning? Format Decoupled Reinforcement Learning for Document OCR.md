---
doc_type: short
full_text: sources/2791 - Reading or Reasoning? Format Decoupled Reinforcement Learning for Document OCR.md
---

# 2791. Reading or Reasoning? Format Decoupled Reinforcement Learning for Document OCR

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reading or Reasoning? Format Decoupled Reinforcement Learning for Document OCR
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_Reading_or_Reasoning_Format_Decoupled_Reinforcement_Learning_for_Document_OCR_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_Reading_or_Reasoning_Format_Decoupled_Reinforcement_Learning_for_Document_OCR_CVPR_2026_paper.pdf

## Abstract-backed summary

Reading text from images or scanned documents via OCR models has been a longstanding focus of
researchers. Intuitively, text reading is perceived as a straightforward perceptual task, and
existing work primarily focuses on constructing enriched data engineering to enhance SFT
capabilities. In this work, we observe that even advanced OCR models exhibit significantly higher
entropy in formatted text (e.g., formula, table) compared to plain text, often by an order of
magnitude. These statistical patterns reveal that advanced OCR models struggle with high output
uncertainty when dealing with format sensitive document, suggesting that reasoning over diverse
reading pathways may improve OCR performance. To address this, we propose Format Decoupled
Reinforcement Learning (FD-RL) , which leverages high-entropy patterns for targeted optimization.
Our approach employs entropy-based data filtration strategy to identify format-intensive instances,
and adopt format decoupled rewards tailored to different format types, enabling format-level
validation rather than token-level memorization. FD-RL achieves an average score of 90.41 on
OmniDocBench, demonstrating highly competitive performance among end-to-end models on this highly
popular benchmark. More importantly, we conduct comprehensive ablation studies over data, training,
filtering, and rewarding strategies, thoroughly validating their effectiveness.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2791 - Reading or Reasoning? Format Decoupled Reinforcement Learning for Document OCR]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Yufeng, Chen, Lei, Zeng, Zhixiong, Zhao, Xuanle, Jiang, Deyang, Zheng, Liming, Huang, Jing, Qiu, Haibo, Shi, Peng, Yang, Siqi, Ma, Lin

