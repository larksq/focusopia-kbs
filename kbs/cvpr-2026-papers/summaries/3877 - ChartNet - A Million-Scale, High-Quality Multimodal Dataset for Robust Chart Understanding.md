---
doc_type: short
full_text: sources/3877 - ChartNet - A Million-Scale, High-Quality Multimodal Dataset for Robust Chart Understanding.md
---

# 3877. ChartNet: A Million-Scale, High-Quality Multimodal Dataset for Robust Chart Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChartNet: A Million-Scale, High-Quality Multimodal Dataset for Robust Chart Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kondic_ChartNet_A_Million-Scale_High-Quality_Multimodal_Dataset_for_Robust_Chart_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kondic_ChartNet_A_Million-Scale_High-Quality_Multimodal_Dataset_for_Robust_Chart_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding charts requires models to jointly reason over geometric visual patterns, structured
numerical data, and natural language -- a capability where current vision-language models (VLMs)
remain limited. We introduce ChartNet, a high-quality, million-scale multimodal dataset designed to
advance chart interpretation and reasoning. ChartNet leverages a novel code-guided synthesis
pipeline to generate 1.5 million diverse chart samples spanning 24 chart types and 6 plotting
libraries. Each sample consists of five aligned components: plotting code, rendered chart image,
data table, natural language summary, and question-answering with reasoning, providing fine-grained
cross-modal alignment. To capture the full spectrum of chart comprehension, ChartNet additionally
includes specialized subsets encompassing human annotated data, real-world data, safety, and
grounding. Moreover, a rigorous quality-filtering pipeline ensures visual fidelity, semantic
accuracy, and diversity across chart representations. Fine-tuning on ChartNet consistently improves
results across benchmarks, demonstrating its utility as large-scale supervision for multimodal
models. As the largest open-source dataset of its kind, ChartNet aims to support the development of
foundation models with robust and generalizable capabilities for data visualization understanding.
The dataset is publicly available at https://huggingface.co/datasets/ibm-granite/ChartNet

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3877 - ChartNet - A Million-Scale, High-Quality Multimodal Dataset for Robust Chart Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kondic, Jovana, Li, Pengyuan, Joshi, Dhiraj, Sanchez, Isaac, Wiesel, Ben, Abedin, Shafiq, Alfassy, Amit, Schwartz, Eli, Caraballo, Daniel, Cinar, Yagmur Gizem, Scheidegger, Florian, Ross, Steven I., Weidele, Daniel Karl I., Hua, Hang, Arutyunova, Ekaterina, Herzig, Roei, Wang, Zihan, Yu, Xinyue, Zhao, Yunfei, Jiang, Sicong, Liu, Minghao, Lin, Qunshu, Oliva, Aude, Feris, Rogerio

